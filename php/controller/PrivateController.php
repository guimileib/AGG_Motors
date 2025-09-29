<?php
ini_set('display_errors', 0);
error_reporting(0);

ob_start();
session_start();

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-cache, must-revalidate');
header('Pragma: no-cache');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

ob_clean();

require "../config/conexao.php";
require "../config/upload-config.php";
require "../models/Anuncio.php";
require "../models/Foto.php";
require "../models/Interesse.php";

function sendJsonResponse($data) {
    error_log("PrivateController Response: " . json_encode($data));
    
    ob_clean();
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    ob_end_flush();
    exit();
}

function logDebug($message) {
    error_log("PrivateController Debug: " . $message);
}

if (!isset($_SESSION['usuario_id'])) {
    sendJsonResponse(['success' => false, 'message' => 'Acesso não autorizado.']);
}

$acao = $_GET['acao'] ?? '';

try {
    $pdo = mysqlConnect();
} catch (Exception $e) {
    sendJsonResponse(['success' => false, 'message' => 'Erro de conexão com banco de dados.']);
}

switch ($acao) {
    case 'criar_anuncio':
        logDebug("Iniciando criação de anúncio para usuário: " . $_SESSION['usuario_id']);
        
        $descricao = trim($_POST['descricao'] ?? '');
        $marca = trim($_POST['marca'] ?? '');
        $modelo = trim($_POST['modelo'] ?? '');
        $ano = (int)($_POST['ano'] ?? 0);
        $cor = trim($_POST['cor'] ?? '');
        $quilometragem = (int)($_POST['km'] ?? 0);
        $valor = (float)($_POST['valor'] ?? 0);
        $cidade = trim($_POST['cidade'] ?? '');
        $estado = trim($_POST['estado'] ?? '');
        $usuario_id = $_SESSION['usuario_id'];
        
        logDebug("Dados recebidos - Marca: $marca, Modelo: $modelo, Ano: $ano");

        $errors = [];

        if (empty($marca) || strlen($marca) < 2 || strlen($marca) > 50) {
            $errors[] = 'Marca deve ter entre 2 e 50 caracteres.';
        } elseif (!preg_match('/^[A-Za-z\s]+$/', $marca)) {
            $errors[] = 'Marca deve conter apenas letras.';
        }

        if (empty($modelo) || strlen($modelo) < 2 || strlen($modelo) > 50) {
            $errors[] = 'Modelo deve ter entre 2 e 50 caracteres.';
        }

        $currentYear = date('Y');
        if ($ano < 1900 || $ano > ($currentYear + 1)) {
            $errors[] = "Ano deve estar entre 1900 e " . ($currentYear + 1) . ".";
        }

        if (empty($cor) || strlen($cor) < 2 || strlen($cor) > 30) {
            $errors[] = 'Cor deve ter entre 2 e 30 caracteres.';
        } elseif (!preg_match('/^[A-Za-zÀ-ÿ\s]+$/', $cor)) {
            $errors[] = 'Cor deve conter apenas letras.';
        }

        if ($quilometragem < 0 || $quilometragem > 9999999) {
            $errors[] = 'Quilometragem deve estar entre 0 e 9.999.999 km.';
        }

        if ($valor <= 0 || $valor > 9999999) {
            $errors[] = 'Valor deve ser maior que zero e não exceder R$ 9.999.999,00.';
        }

        $estadosValidos = ['AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 
                          'MA', 'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI', 
                          'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'];
        if (!in_array($estado, $estadosValidos)) {
            $errors[] = 'Estado inválido.';
        }

        if (empty($cidade) || strlen($cidade) < 2 || strlen($cidade) > 100) {
            $errors[] = 'Cidade deve ter entre 2 e 100 caracteres.';
        } elseif (!preg_match('/^[A-Za-zÀ-ÿ\s]+$/', $cidade)) {
            $errors[] = 'Cidade deve conter apenas letras.';
        }

        if (!empty($errors)) {
            sendJsonResponse(['success' => false, 'message' => implode(' ', $errors)]);
        }

        try {
            if (!is_dir(UPLOAD_PATH)) {
                mkdir(UPLOAD_PATH, 0755, true);
            }

            $pdo->beginTransaction();

            try {
                $id = Anuncio::Create(
                    $pdo, $usuario_id, $marca, $modelo, $ano, $cor, $quilometragem, $descricao, $valor, $estado, $cidade
                );

                $fotoCount = 0;
                $uploadErrors = [];
                $fotosProcessadas = [];
                
                if (isset($_FILES['fotos']) && !empty($_FILES['fotos']['tmp_name'][0])) {
                    foreach ($_FILES['fotos']['tmp_name'] as $i => $tmpName) {
                        if (!empty($tmpName)) {
                            $fileData = [
                                'name' => $_FILES['fotos']['name'][$i],
                                'type' => $_FILES['fotos']['type'][$i],
                                'tmp_name' => $tmpName,
                                'error' => $_FILES['fotos']['error'][$i],
                                'size' => $_FILES['fotos']['size'][$i]
                            ];
                            
                            $errors = validateUpload($fileData);
                            if (!empty($errors)) {
                                $uploadErrors[] = "Foto " . ($i + 1) . ": " . implode(', ', $errors);
                                continue;
                            }
                            
                            $nomeArquivo = generateUniqueFileName($fileData['name']);
                            $caminhoCompleto = UPLOAD_PATH . $nomeArquivo;
                            
                            if (move_uploaded_file($tmpName, $caminhoCompleto)) {
                                $fotosProcessadas[] = $caminhoCompleto;
                                
                                $caminhoRedimensionado = UPLOAD_PATH . 'thumb_' . $nomeArquivo;
                                if (resizeImage($caminhoCompleto, $caminhoRedimensionado, 800, 600, 85)) {
                                    $fotosProcessadas[] = $caminhoRedimensionado;
                                }
                                
                                Foto::Create($pdo, $id, $nomeArquivo);
                                $fotoCount++;
                                
                            } else {
                                $uploadErrors[] = "Erro ao salvar foto " . ($i + 1);
                                throw new Exception("Falha no upload de arquivo");
                            }
                        }
                    }
                }

                $pdo->commit();

                $response = [
                    'success' => true,
                    'message' => 'Anúncio criado com sucesso!',
                    'id' => $id,
                    'fotos' => $fotoCount
                ];
                
                if (!empty($uploadErrors)) {
                    $response['warnings'] = $uploadErrors;
                }
                
                sendJsonResponse($response);

            } catch (Exception $e) {
                $pdo->rollback();
                
                if (isset($fotosProcessadas)) {
                    foreach ($fotosProcessadas as $arquivo) {
                        if (file_exists($arquivo)) {
                            unlink($arquivo);
                        }
                    }
                }
                
                throw $e;
            }

        } catch (Exception $e) {
            sendJsonResponse([
                'success' => false,
                'message' => 'Erro interno do servidor. Tente novamente.'
            ]);
        }

    case 'get_anuncios_usuario':
        $usuario_id = $_SESSION['usuario_id'];
        
        try {
            $anuncios = Anuncio::GetAnunciosUsuario($pdo, $usuario_id);
            echo json_encode($anuncios);
        } catch (Exception $e) {
            echo json_encode(['erro' => 'Erro ao buscar anúncios']);
        }
        break;

    case 'get_anuncio':
        $anuncio_id = (int)($_GET['id'] ?? 0);
        
        if (!$anuncio_id) {
            echo json_encode(['erro' => 'ID do anúncio não fornecido']);
            exit();
        }
        
        try {
            $anuncio = Anuncio::Get($pdo, $anuncio_id);
            
            $fotos = Foto::GetByAnuncio($pdo, $anuncio_id);
            $anuncio->fotos = $fotos;
            
            echo json_encode($anuncio);
            
        } catch (Exception $e) {
            echo json_encode(['erro' => 'Anúncio não encontrado']);
        }
        break;

    case 'get_anuncios_com_interesses':
        $usuario_id = $_SESSION['usuario_id'];
        logDebug("Buscando anúncios com interesses para usuário: " . $usuario_id);
        
        try {
            $anuncios = Anuncio::GetAnunciosComInteresses($pdo, $usuario_id);
            logDebug("Anúncios encontrados: " . count($anuncios));
            
            // Verificar se encontrou algum anúncio
            if (empty($anuncios)) {
                logDebug("Nenhum anúncio com interesse encontrado para o usuário");
                sendJsonResponse(['sucesso' => true, 'anuncios' => [], 'message' => 'Nenhum anúncio com interesse encontrado']);
            } else {
                logDebug("Retornando " . count($anuncios) . " anúncios com interesses");
                sendJsonResponse(['sucesso' => true, 'anuncios' => $anuncios]);
            }
        } catch (Exception $e) {
            logDebug("Erro ao buscar anúncios com interesses: " . $e->getMessage());
            sendJsonResponse(['sucesso' => false, 'erro' => 'Erro ao buscar anúncios com interesses: ' . $e->getMessage()]);
        }
        break;

    case 'buscar_interesses':
        $anuncio_id = (int)($_GET['anuncio_id'] ?? 0);
        
        if (!$anuncio_id) {
            sendJsonResponse(['success' => false, 'message' => 'ID do anúncio não fornecido']);
        }
        
        $usuario_id = $_SESSION['usuario_id'];
        
        try {
            $resultado = Interesse::GetAnuncioWithInteresses($pdo, $anuncio_id, $usuario_id);
            
            if (!$resultado) {
                sendJsonResponse(['success' => false, 'message' => 'Anúncio não encontrado ou acesso negado']);
            }
            
            sendJsonResponse([
                'success' => true,
                'total' => $resultado['total'],
                'anuncio' => $resultado['anuncio'],
                'interesses' => $resultado['interesses']
            ]);
            
        } catch (Exception $e) {
            logDebug("Erro ao buscar interesses: " . $e->getMessage());
            sendJsonResponse(['success' => false, 'message' => 'Erro interno do servidor']);
        }

    case 'excluir_anuncio':
        $usuario_id = $_SESSION['usuario_id'];
        $input = json_decode(file_get_contents('php://input'), true);
        $anuncio_id = (int)($input['anuncio_id'] ?? 0);
        
        if (!$anuncio_id) {
            echo json_encode(['sucesso' => false, 'erro' => 'ID do anúncio não fornecido']);
            exit();
        }
        
        try {
            $sucesso = Anuncio::Excluir($pdo, $anuncio_id, $usuario_id);
            if ($sucesso) {
                echo json_encode(['sucesso' => true, 'message' => 'Anúncio excluído com sucesso']);
            } else {
                echo json_encode(['sucesso' => false, 'erro' => 'Anúncio não encontrado ou sem permissão']);
            }
        } catch (Exception $e) {
            echo json_encode(['sucesso' => false, 'erro' => 'Erro ao excluir anúncio']);
        }
        break;

    default:
        echo json_encode(['sucesso' => false, 'erro' => 'Ação não reconhecida.']);
        break;
}
?>
