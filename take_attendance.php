<?php

// Fichier où sont stockés les étudiants
$students_file = "students.json";

// Vérifier si students.json existe
if (!file_exists($students_file)) {
    die("Error: students.json not found. Add students first.");
}

// Charger les étudiants
$students = json_decode(file_get_contents($students_file), true);

// Date du jour
$today = date("Y-m-d");
$attendance_file = "attendance_" . $today . ".json";


// SI LE FORMULAIRE EST ENVOYÉ

if ($_SERVER["REQUEST_METHOD"] === "POST") {

    // Si déjà existant → empêcher double pointage
    if (file_exists($attendance_file)) {
        die("<h2>Attendance for today has already been taken.</h2>
             <a href='take_attendance.php'>Back</a>");
    }

    // Récupérer le tableau "attendance[]" envoyé par le formulaire
    $attendance = [];

    foreach ($students as $s) {
        $id = $s["student_id"];
        $status = isset($_POST["attendance"][$id]) ? $_POST["attendance"][$id] : "absent";

        $attendance[] = [
            "student_id" => $id,
            "status" => $status
        ];
    }

    // Sauvegarder
    file_put_contents($attendance_file, json_encode($attendance, JSON_PRETTY_PRINT));

    echo "<h2>Attendance saved successfully for $today!</h2>";
    echo "<a href='take_attendance.php'>Take again</a>";
    exit;
}

?>
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Take Attendance</title>
</head>
<body>
    <h1>Take Attendance</h1>

    <?php
    // Vérifier si déjà existant AVANT affichage
    if (file_exists($attendance_file)) {
        echo "<p style='color:red;'><strong>Attendance for today has already been taken.</strong></p>";
        echo "<a href='attendance_$today.json' target='_blank'>View today's file</a>";
        exit;
    }
    ?>

    <form method="POST" action="take_attendance.php">
        <table border="1" cellpadding="10">
            <tr>
                <th>Student ID</th>
                <th>Name</th>
                <th>Present</th>
                <th>Absent</th>
            </tr>

            <?php foreach ($students as $s): ?>
                <tr>
                    <td><?= htmlspecialchars($s["student_id"]) ?></td>
                    <td><?= htmlspecialchars($s["name"]) ?></td>

                    <td>
                        <input type="radio" 
                               name="attendance[<?= $s['student_id'] ?>]" 
                               value="present" required>
                    </td>

                    <td>
                        <input type="radio" 
                               name="attendance[<?= $s['student_id'] ?>]" 
                               value="absent" required>
                    </td>
                </tr>
            <?php endforeach; ?>
        </table>

        <br>
        <button type="submit">Save Attendance</button>
    </form>
</body>
</html>
