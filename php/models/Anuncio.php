<?php

class Anuncio
{
    static function Create($pdo, $usuario_id, $marca, $modelo, $ano, $cor, $quilometragem, $descricao, $valor, $estado, $cidade)
    {
        $stmt = $pdo->prepare(
            <<<SQL
            INSERT INTO anuncios (usuario_id, marca, modelo, ano, cor, quilometragem, descricao, valor, estado, cidade, id_anunciante)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            SQL
        );

        $stmt->execute([$usuario_id, $marca, $modelo, $ano, $cor, $quilometragem, $descricao, $valor, $estado, $cidade, $usuario_id]);

        return $pdo->lastInsertId();
    }

    static function Get($pdo, $id)
    {
        $stmt = $pdo->prepare(
            <<<SQL
            SELECT id, usuario_id, marca, modelo, ano, cor, quilometragem, descricao, valor, estado, cidade, data_hora, id_anunciante
            FROM anuncios
            WHERE id = ?
            SQL
        );

        $stmt->execute([$id]);
        if ($stmt->rowCount() == 0)
            throw new Exception("Anúncio não localizado");

        return $stmt->fetch(PDO::FETCH_OBJ);
    }

    static function GetMarcas($pdo)
    {
        $stmt = $pdo->query(
            <<<SQL
            SELECT DISTINCT marca FROM anuncios ORDER BY marca
            SQL
        );
        return $stmt->fetchAll(PDO::FETCH_COLUMN);
    }

    static function GetModelos($pdo, $marca)
    {
        $stmt = $pdo->prepare(
            <<<SQL
            SELECT DISTINCT modelo FROM anuncios WHERE marca = ? ORDER BY modelo
            SQL
        );
        $stmt->execute([$marca]);
        return $stmt->fetchAll(PDO::FETCH_COLUMN);
    }

    static function GetCidades($pdo, $marca, $modelo)
    {
        $stmt = $pdo->prepare(
            <<<SQL
            SELECT DISTINCT cidade FROM anuncios WHERE marca = ? AND modelo = ? ORDER BY cidade
            SQL
        );
        $stmt->execute([$marca, $modelo]);
        return $stmt->fetchAll(PDO::FETCH_COLUMN);
    }

    static function GetAnunciosFiltrados($pdo, $marca = null, $modelo = null, $cidade = null)
    {
        $sql = <<<SQL
        SELECT a.*, 
               (SELECT f.nome_arq_foto 
                FROM fotos f 
                WHERE f.anuncio_id = a.id 
                ORDER BY f.id ASC 
                LIMIT 1) as foto_principal
        FROM anuncios a 
        WHERE 1=1
        SQL;
        $params = [];
        
        if ($marca) {
            $sql .= " AND a.marca = ?";
            $params[] = $marca;
        }
        if ($modelo) {
            $sql .= " AND a.modelo = ?";
            $params[] = $modelo;
        }
        if ($cidade) {
            $sql .= " AND a.cidade = ?";
            $params[] = $cidade;
        }
        $sql .= " ORDER BY a.data_hora DESC LIMIT 20";
        
        $stmt = $pdo->prepare($sql);
        $stmt->execute($params);
        return $stmt->fetchAll(PDO::FETCH_OBJ);
    }

    static function GetAnunciosUsuario($pdo, $usuario_id)
    {
        $stmt = $pdo->prepare(
            <<<SQL
            SELECT a.id, a.descricao, a.marca, a.modelo, a.ano, a.valor, a.cor, a.quilometragem, a.data_hora, a.estado, a.cidade,
                   (SELECT f.nome_arq_foto 
                    FROM fotos f 
                    WHERE f.anuncio_id = a.id 
                    ORDER BY f.id ASC 
                    LIMIT 1) as foto_principal
            FROM anuncios a
            WHERE a.usuario_id = ?
            ORDER BY a.data_hora DESC
            SQL
        );
        $stmt->execute([$usuario_id]);
        return $stmt->fetchAll(PDO::FETCH_OBJ);
    }

    static function GetAnunciosComInteresses($pdo, $usuario_id)
    {
        $stmt = $pdo->prepare(
            <<<SQL
            SELECT a.id, a.descricao, a.marca, a.modelo, a.ano, a.valor, a.cor, a.quilometragem, a.data_hora, a.estado, a.cidade,
                   (SELECT f.nome_arq_foto 
                    FROM fotos f 
                    WHERE f.anuncio_id = a.id 
                    ORDER BY f.id ASC 
                    LIMIT 1) as foto_principal,
                   COUNT(i.id) as total_interesses
            FROM anuncios a
            INNER JOIN interesses i ON a.id = i.anuncio_id
            WHERE a.usuario_id = ?
            GROUP BY a.id, a.descricao, a.marca, a.modelo, a.ano, a.valor, a.cor, a.quilometragem, a.data_hora, a.estado, a.cidade
            ORDER BY COUNT(i.id) DESC, a.data_hora DESC
            SQL
        );
        $stmt->execute([$usuario_id]);
        return $stmt->fetchAll(PDO::FETCH_OBJ);
    }

    static function Excluir($pdo, $anuncio_id, $usuario_id)
    {
        $stmt = $pdo->prepare("SELECT id FROM anuncios WHERE id = ? AND usuario_id = ?");
        $stmt->execute([$anuncio_id, $usuario_id]);
        
        if (!$stmt->fetch()) {
            return false;
        }

        $stmt = $pdo->prepare("DELETE FROM anuncios WHERE id = ? AND usuario_id = ?");
        return $stmt->execute([$anuncio_id, $usuario_id]);
    }
}
