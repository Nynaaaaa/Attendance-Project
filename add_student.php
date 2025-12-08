<?php
// add_student.php
declare(strict_types=1);

function h($s){ return htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8'); }

$file = __DIR__ . '/students.json';//cheminvers le fichiers json

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: form.html');
    exit;
}

// Récupération et nettoyage
$student_id = isset($_POST['student_id']) ? trim($_POST['student_id']) : '';//trim pour enlever espace
$name       = isset($_POST['name'])       ? trim($_POST['name'])       : '';
$group      = isset($_POST['group'])      ? trim($_POST['group'])      : '';

$errors = [];

// validations simples
if ($student_id === '') $errors[] = 'Student ID est requis.';
if ($name === '')       $errors[] = 'Name est requis.';
if ($group === '')      $errors[] = 'Group est requis.';

// student_id: alphanum et tirets/underscores autorisés (exemple)
if ($student_id !== '' && !preg_match('/^[A-Za-z0-9_-]{1,30}$/', $student_id)) {
    $errors[] = 'Student ID invalide. Utilise lettres, chiffres, - ou _.';
}

// early load students
$students = [];
if (file_exists($file)) {
    $json = file_get_contents($file);
    $decoded = json_decode($json, true);
    if (is_array($decoded)) $students = $decoded;//decoded est un tableau  
}

// check duplicate ID
foreach ($students as $s) {
    if (isset($s['student_id']) && $s['student_id'] === $student_id) {
        $errors[] = 'Un étudiant avec ce Student ID existe déjà.';
        break;
    }
}
$query = "INSERT INTO students(Student Id,Name,Group) VALUES ('$student_id','$name','$group')";
// If errors -> show form-like page with errors
if (!empty($errors)) {
    ?>
    <!DOCTYPE html>
    <html lang="fr">
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width,initial-scale=1">
      <title>Erreur - Ajouter étudiant</title>
      <link rel="stylesheet" href="styles.css">
    </head>
    <body>
    <div class="container">
      <div class="header">
       <div class="h1">Erreur</div><div class="hint">Corrige les erreurs ci-dessous</div></div></div>
        <div class="hint">gestion_etudiants</div>
      </div>

      <?php foreach ($errors as $err): ?>
        <div class="message err"><?= h($err) ?></div>
      <?php endforeach; ?>

      <div style="margin-top:14px;">
        <a class="btn secondary" href="form.html">Retour au formulaire</a>
      </div>
    </div>
    </body>
    </html>
    <?php
    exit;
}

// Add new student
$new = [
    'student_id' => $student_id,
    'name'       => $name,
    'group'      => $group,
    'added_at'   => date('c')
];

$students[] = $new;

// Save JSON safely
$json_new = json_encode($students, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
if (file_put_contents($file, $json_new, LOCK_EX) === false) {
    // failure saving
    ?>
    <!DOCTYPE html>
    <html lang="fr">
    <head><meta charset="utf-8"><title>Erreur sauvegarde</title><link rel="stylesheet" href="styles.css"></head>
    <body>
    <div class="container">
      <div class="header">
        <div class="brand"><div class="logo">ED</div><div><div class="h1">Erreur</div><div class="hint">Impossible d'enregistrer</div></div></div>
      </div>
      <div class="message err">Erreur lors de la sauvegarde du fichier students.json. Vérifie les permissions du dossier.</div>
      <a class="btn secondary" href="form.html">Retour</a>
    </div>
    </body>
    </html>
    <?php
    exit;
}

// Success — show confirmation
?>
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Étudiant ajouté</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="brand"><div class="logo">ED</div><div><div class="h1">Étudiant ajouté ✓</div><div class="hint">Enregistré avec succès</div></div></div>
      <div class="hint"><?= h(date('d M Y H:i')) ?></div>
    </div>

    <div class="message ok">
      <div>
        <strong>Succès — l'étudiant a été ajouté !</strong>
        <div class="small">Détails :</div>
        <div style="margin-top:8px;">
          <div><strong>ID:</strong> <?= h($student_id) ?></div>
          <div><strong>Name:</strong> <?= h($name) ?></div>
          <div><strong>Group:</strong> <?= h($group) ?></div>
        </div>
      </div>
    </div>

    <div style="margin-top:16px; display:flex; gap:10px;">
      <a class="btn" href="form.html">Ajouter un autre</a>
      <a class="btn secondary" href="students.json" target="_blank">Voir students.json</a>
    </div>
  </div>
</body>
</html>
