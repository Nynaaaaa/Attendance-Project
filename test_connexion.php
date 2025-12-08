<?php
// test_connection.php
require "db_connect.php";

$conn = getDBConnection();

if ($conn) {
    echo "<h2>Connection successful !</h2>";
} else {
    echo "<h2>Connection failed </h2>";
}
