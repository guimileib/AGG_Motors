<?php

class Foto
{
    static function Create($pdo, $anuncio_id, $nome_arq_foto)
    {
        $stmt = $pdo->prepare(
            <<<SQL
            INSERT INTO fotos (anuncio_id, nome_arq_foto)
            VALUES (?, ?)
            SQL
        );
        $stmt->execute([$anuncio_id, $nome_arq_foto]);
    }

    static function GetByAnuncio($pdo, $anuncio_id)
    {
        $stmt = $pdo->prepare(
            <<<SQL
            SELECT id, nome_arq_foto
            FROM fotos
            WHERE anuncio_id = ?
            ORDER BY id ASC
            SQL
        );
        $stmt->execute([$anuncio_id]);
        return $stmt->fetchAll(PDO::FETCH_OBJ);
    }
}
