<?php

class Interesse
{
    static function Create($pdo, $anuncio_id, $nome, $telefone, $mensagem)
    {
        $stmt = $pdo->prepare(
            <<<SQL
            INSERT INTO interesses (anuncio_id, nome, telefone, mensagem)
            VALUES (?, ?, ?, ?)
            SQL
        );
        $stmt->execute([$anuncio_id, $nome, $telefone, $mensagem]);

        return $pdo->lastInsertId();
    }

    static function GetByAnuncio($pdo, $anuncio_id)
    {
        $stmt = $pdo->prepare(
            <<<SQL
            SELECT id, nome, telefone, mensagem, data_hora
            FROM interesses
            WHERE anuncio_id = ?
            ORDER BY data_hora DESC
            SQL
        );
        $stmt->execute([$anuncio_id]);
        return $stmt->fetchAll(PDO::FETCH_OBJ);
    }

    static function GetAnuncioWithInteresses($pdo, $anuncio_id, $usuario_id)
    {
        $stmt = $pdo->prepare(
            <<<SQL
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
            return null;
        }

        $interesses = self::GetByAnuncio($pdo, $anuncio_id);

        foreach ($interesses as &$interesse) {
            $interesse->data_hora_formatada = date('d/m/Y H:i', strtotime($interesse->data_hora));
            $interesse->tempo_desde = self::calcularTempoDecorrido($interesse->data_hora);
        }

        return [
            'anuncio' => $anuncio,
            'interesses' => $interesses,
            'total' => count($interesses)
        ];
    }

    static function calcularTempoDecorrido($data)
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
}
