<?php

session_start();

// Headers CORS
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

if (!isset($_SESSION['usuario_id'])) {
    http_response_code(401);
    echo json_encode(['erro' => 'Usuário não autenticado']);
    exit();
}

require_once __DIR__ . '/config/conexao.php';
require_once __DIR__ . '/models/Interesse.php';

$acao = $_GET['acao'] ?? '';
$usuario_id = $_SESSION['usuario_id'];

switch ($acao) {
    case 'buscar':
        buscarInteresses();
        break;
    default:
        http_response_code(400);
        echo json_encode(['erro' => 'Ação não especificada']);
        break;
}

function buscarInteresses()
{
    global $usuario_id;

    if (!isset($_GET['anuncio_id']) || empty($_GET['anuncio_id'])) {
        http_response_code(400);
        echo json_encode(['erro' => 'ID do anúncio não fornecido']);
        exit();
    }

    $anuncio_id = (int) $_GET['anuncio_id'];

    try {
        $pdo = mysqlConnect();
        $stmt = $pdo->prepare(<<<SQL
                SELECT a.id, a.marca, a.modelo, a.ano, a.valor, a.data_hora,
                   (SELECT f.nome_arq_foto 
                    FROM fotos f 
                    WHERE f.anuncio_id = a.id 
                    ORDER BY f.id ASC 
                    LIMIT 1) as foto_principal
                    FROM anuncios a 
                    WHERE a.id = ? AND a.usuario_id = ?
                SQL
        );
        $stmt->execute([$anuncio_id, $usuario_id]);

        $anuncio = $stmt->fetch(PDO::FETCH_OBJ);

        if (!$anuncio) {
            http_response_code(403);
            echo json_encode(['erro' => 'Anúncio não encontrado ou acesso negado']);
            exit();
        }

        $interesses = Interesse::GetByAnuncio($pdo, $anuncio_id);

        foreach ($interesses as &$interesse) {
            $interesse->data_hora_formatada = date('d/m/Y H:i', strtotime($interesse->data_hora));
            $interesse->tempo_desde = calcularTempoDecorrido($interesse->data_hora);
        }

        echo json_encode([
            'sucesso' => true,
            'total' => count($interesses),
            'anuncio' => $anuncio,
            'interesses' => $interesses
        ]);

    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['erro' => 'Erro interno do servidor: ' . $e->getMessage()]);
    }
}

function calcularTempoDecorrido($data)
{
    $agora = new DateTime();
    $data_interesse = new DateTime($data);
    $diff = $agora->diff($data_interesse);

    if ($diff->days > 0) {
        return $diff->days == 1 ? "1 dia atrás" : $diff->days . " dias atrás";
    } elseif ($diff->h > 0) {
        return $diff->h == 1 ? "1 hora atrás" : $diff->h . " horas atrás";
    } elseif ($diff->i > 0) {
        return $diff->i == 1 ? "1 minuto atrás" : $diff->i . " minutos atrás";
    } else {
        return "Agora mesmo";
    }
}
?>
