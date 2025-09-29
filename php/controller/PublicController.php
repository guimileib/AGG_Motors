<?php
ini_set('display_errors', 0);
error_reporting(0);

ob_start();
session_start();

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

ob_clean();

require "../config/conexao.php";
require "../models/Usuario.php";
require "../models/Anuncio.php";

$acao = $_GET['acao'] ?? '';

if (empty($acao)) {
    echo json_encode(['sucesso' => false, 'erro' => 'Parâmetro ação não fornecido.']);
    exit();
}

switch ($acao) {
    case 'cadastrar_usuario':
        try {
            $pdo = mysqlConnect();
        } catch (Exception $e) {
            echo json_encode(['erro' => 'Erro de conexão com banco de dados']);
            exit();
        }
        
        $nome = $_POST['nome'] ?? '';
        $email = $_POST['email'] ?? '';
        $senha = $_POST['senha'] ?? '';
        $cpf = $_POST['cpf'] ?? '';
        $telefone = $_POST['telefone'] ?? '';

        if ($nome && $email && $senha && $cpf && $telefone) {
            $senhaHash = password_hash($senha, PASSWORD_DEFAULT);
            try {
                $id = Usuario::Create($pdo, $nome, $cpf, $email, $senhaHash, $telefone);
                echo json_encode(['sucesso' => true, 'id' => $id]);
            } catch (Exception $e) {
                if ($e instanceof PDOException && $e->getCode() == 23000) {
                    $msg = 'Já existe um usuário com ';
                    if (strpos($e->getMessage(), 'cpf') !== false) $msg .= 'este CPF.';
                    elseif (strpos($e->getMessage(), 'email') !== false) $msg .= 'este e-mail.';
                    elseif (strpos($e->getMessage(), 'telefone') !== false) $msg .= 'este telefone.';
                    elseif (strpos($e->getMessage(), 'nome') !== false) $msg .= 'este nome.';
                    else $msg .= 'dados repetidos.';
                    echo json_encode(['sucesso' => false, 'erro' => $msg]);
                } else {
                    echo json_encode(['sucesso' => false, 'erro' => 'Erro ao cadastrar usuário.']);
                }
            }
        } else {
            echo json_encode(['sucesso' => false, 'erro' => 'Dados obrigatórios ausentes.']);
        }
        break;

    case 'login':
        try {
            $pdo = mysqlConnect();
        } catch (Exception $e) {
            echo json_encode(['sucesso' => false, 'erro' => 'Erro de conexão com banco de dados']);
            exit();
        }
        
        $email = $_POST['email'] ?? '';
        $senha = $_POST['senha'] ?? '';

        if (!$email || !$senha) {
            echo json_encode(['sucesso' => false, 'erro' => 'Preencha todos os campos.']);
            exit();
        }

        try {
            $sql = <<<SQL
                SELECT id, nome, senha
                FROM usuarios
                WHERE email = ?
                SQL;

            $stmt = $pdo->prepare($sql);
            $stmt->execute([$email]);
            
            $usuario = $stmt->fetch(PDO::FETCH_OBJ);

            if ($usuario && password_verify($senha, $usuario->senha)) {
                $_SESSION['usuario_id'] = $usuario->id;
                $_SESSION['usuario_nome'] = $usuario->nome;
                echo json_encode(['sucesso' => true]);
            } else {
                echo json_encode(['sucesso' => false, 'erro' => 'E-mail ou senha incorretos.']);
            }
        } catch (Exception $e) {
            echo json_encode(['sucesso' => false, 'erro' => 'Erro no servidor.']);
        }
        break;

    case 'logout':
        session_destroy();
        echo json_encode(['sucesso' => true]);
        break;

    case 'get_marcas':
        try {
            $pdo = mysqlConnect();
            $marcas = Anuncio::GetMarcas($pdo);
            echo json_encode($marcas);
        } catch (Exception $e) {
            echo json_encode(['erro' => 'Erro ao buscar marcas']);
        }
        break;

    case 'get_modelos':
        try {
            $pdo = mysqlConnect();
            $marca = $_GET['marca'] ?? '';
            $modelos = Anuncio::GetModelos($pdo, $marca);
            echo json_encode($modelos);
        } catch (Exception $e) {
            echo json_encode(['erro' => 'Erro ao buscar modelos']);
        }
        break;

    case 'get_cidades':
        try {
            $pdo = mysqlConnect();
            $marca = $_GET['marca'] ?? '';
            $modelo = $_GET['modelo'] ?? '';
            $cidades = Anuncio::GetCidades($pdo, $marca, $modelo);
            echo json_encode($cidades);
        } catch (Exception $e) {
            echo json_encode(['erro' => 'Erro ao buscar cidades']);
        }
        break;

    case 'get_anuncios_filtrados':
        try {
            $pdo = mysqlConnect();
            $marca = $_GET['marca'] ?? null;
        $modelo = $_GET['modelo'] ?? null;
        $cidade = $_GET['cidade'] ?? null;
            $anuncios = Anuncio::GetAnunciosFiltrados($pdo, $marca, $modelo, $cidade);
            echo json_encode($anuncios);
        } catch (Exception $e) {
            echo json_encode(['erro' => 'Erro ao buscar anúncios']);
        }
        break;

    case 'registrar_interesse':
        try {
            $pdo = mysqlConnect();
        } catch (Exception $e) {
            echo json_encode(['sucesso' => false, 'erro' => 'Erro de conexão com banco de dados']);
            exit();
        }
        
        $anuncio_id = (int)($_POST['anuncio_id'] ?? 0);
        $nome = trim($_POST['nome'] ?? '');
        $telefone = trim($_POST['telefone'] ?? '');
        $mensagem = trim($_POST['mensagem'] ?? '');
        
        $errors = [];
        
        if ($anuncio_id <= 0) {
            $errors[] = 'ID do anúncio inválido.';
        }
        
        if (empty($nome) || strlen($nome) < 2 || strlen($nome) > 100) {
            $errors[] = 'Nome deve ter entre 2 e 100 caracteres.';
        } elseif (!preg_match('/^[A-Za-zÀ-ÿ\s]+$/', $nome)) {
            $errors[] = 'Nome deve conter apenas letras.';
        }
        
        if (empty($telefone)) {
            $errors[] = 'Telefone é obrigatório.';
        } else {
            $telefoneLimpo = preg_replace('/\D/', '', $telefone);
            if (strlen($telefoneLimpo) < 10 || strlen($telefoneLimpo) > 11) {
                $errors[] = 'Telefone deve ter 10 ou 11 dígitos.';
            } elseif (preg_match('/^(\d)\1+$/', $telefoneLimpo)) {
                $errors[] = 'Telefone inválido.';
            }
        }
        
        if (empty($mensagem) || strlen($mensagem) < 10 || strlen($mensagem) > 500) {
            $errors[] = 'Mensagem deve ter entre 10 e 500 caracteres.';
        }
        
        if (empty($errors)) {
            try {
                $anuncio = Anuncio::Get($pdo, $anuncio_id);
                if (!$anuncio) {
                    $errors[] = 'Anúncio não encontrado.';
                }
            } catch (Exception $e) {
                $errors[] = 'Anúncio não encontrado.';
            }
        }
        
        if (!empty($errors)) {
            echo json_encode(['success' => false, 'message' => implode(' ', $errors)]);
            exit();
        }
        
        require_once "../models/Interesse.php";
        try {
            Interesse::Create($pdo, $anuncio_id, $nome, $telefone, $mensagem);
            echo json_encode(['success' => true, 'message' => 'Interesse registrado com sucesso!']);
        } catch (Exception $e) {
            echo json_encode(['success' => false, 'message' => 'Erro interno do servidor. Tente novamente.']);
        }
        break;

    default:
        echo json_encode(['sucesso' => false, 'erro' => 'Ação inválida.']);
        break;
}

