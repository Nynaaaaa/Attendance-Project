<?php
// db_connect.php

function getDBConnection() {
    $config = require __DIR__ . '/config.php';

    try {
        $dsn = "mysql:host={$config['host']};dbname={$config['dbname']};charset=utf8mb4";//cette ligne veut dire

        $pdo = new PDO($dsn, $config['username'], $config['password']);

        // Options pour une connexion plus propre
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);//fech assoc c pour avoir le nom des colonnes 

        return $pdo;

    } catch (PDOException $e) {//pdoexeption class pour generer les errurs

        // LOG optionnel si tu veux garder une trace
        $error_message = "[" . date("Y-m-d H:i:s") . "] " . $e->getMessage() . "\n";
        file_put_contents("db_errors.log", $error_message, FILE_APPEND);

        // Message propre sans détails internes
        die("Database connection failed. Check configuration.");
    }
}

