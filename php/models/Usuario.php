<?php

class Usuario
{
    static function Get($pdo, $id)
    {
        $stmt = $pdo->prepare(
            <<<SQL
            SELECT id, nome, cpf, email, senha, telefone
            FROM usuarios
            WHERE id = ?
            SQL
        );

        $stmt->execute([$id]);
        if ($stmt->rowCount() == 0)
            throw new Exception("Usuário não localizado");

        $usuario = $stmt->fetch(PDO::FETCH_OBJ);
        return $usuario;
    }

    static function Create($pdo, $nome, $cpf, $email, $senhaHash, $telefone)
    {
        try {
            $stmt = $pdo->prepare(
                <<<SQL
                INSERT INTO usuarios (nome, cpf, email, senha, telefone)
                VALUES (?, ?, ?, ?, ?)
                SQL
            );
            $stmt->execute([$nome, $cpf, $email, $senhaHash, $telefone]);
            return $pdo->lastInsertId();
        } catch (Exception $e) {
            throw $e;
        }
    }

}
