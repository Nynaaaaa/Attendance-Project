<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Add Student</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            max-width: 600px;
            margin: 50px auto;
            padding: 20px;
            background-color: #f5f5f5;
        }
        .container {
            background-color: white;
            padding: 30px;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        h1 {
            color: #333;
            text-align: center;
            margin-bottom: 30px;
        }
        .form-group {
            margin-bottom: 20px;
        }
        label {
            display: block;
            margin-bottom: 5px;
            font-weight: bold;
            color: #555;
        }
        input[type="text"] {
            width: 100%;
            padding: 10px;
            border: 1px solid #ddd;
            border-radius: 4px;
            font-size: 16px;
            box-sizing: border-box;
        }
        button {
            background-color: #007bff;
            color: white;
            padding: 12px 30px;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            font-size: 16px;
            width: 100%;
        }
        button:hover {
            background-color: #0056b3;
        }
        .message {
            padding: 15px;
            margin: 20px 0;
            border-radius: 4px;
            text-align: center;
        }
        .success {
            background-color: #d4edda;
            color: #155724;
            border: 1px solid #c3e6cb;
        }
        .error {
            background-color: #f8d7da;
            color: #721c24;
            border: 1px solid #f5c6cb;
        }
        .errors {
            background-color: #f8d7da;
            color: #721c24;
            padding: 15px;
            margin-bottom: 20px;
            border-radius: 4px;
        }
        .student-info {
            background-color: #e9ecef;
            padding: 15px;
            border-radius: 4px;
            margin: 20px 0;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Add New Student</h1><?php
        // Initialize variables
        $student_id = $name = $group = '';
        $errors = [];
        $success_message = '';

        // Check if form is submitted
        if ($_SERVER['REQUEST_METHOD'] === 'POST') {
            // Get form data and sanitize
            $student_id = trim($_POST['student_id'] ?? '');
            $name = trim($_POST['name'] ?? '');
            $group = trim($_POST['group'] ?? '');

            // Validation
            if (empty($student_id)) {
                $errors[] = "Student ID is required.";
            } elseif (!preg_match('/^[A-Za-z0-9_-]+$/', $student_id)) {
                $errors[] = "Student ID can only contain letters, numbers, hyphens, and underscores.";
            }

            if (empty($name)) {
                $errors[] = "Name is required.";
            } elseif (!preg_match('/^[A-Za-z\s\'-]+$/', $name)) {
                $errors[] = "Name can only contain letters, spaces, hyphens, and apostrophes.";
            }

            if (empty($group)) {
                $errors[] = "Group is required.";
            }

            // If no validation errors, process the data
            if (empty($errors)) {
                try {
                    // Load existing students from JSON file
                    $filename = 'students.json';
                    $students = [];
                    
                    if (file_exists($filename)) {
                        $json_data = file_get_contents($filename);
                        if ($json_data !== false && $json_data !== '') {
                            $students = json_decode($json_data, true);
                            if ($students === null) {
                                // If JSON is invalid, start with empty array
                                $students = [];
                            }
                        }
                    }

                    // Check if student ID already exists
                    $student_exists = false;
                    foreach ($students as $student) {
                        if ($student['student_id'] === $student_id) {
                            $student_exists = true;
                            break;
                        }
                    }

                    if ($student_exists) {
                        $errors[] = "A student with ID '$student_id' already exists.";
                    } else {
                        // Add new student
                        $new_student = [
                            'student_id' => $student_id,
                            'name' => $name,
                            'group' => $group,
                            'added_date' => date('Y-m-d H:i:s')
                        ];

                        $students[] = $new_student;

                        // Save back to JSON file
                        $json_result = json_encode($students, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
                        
                        if (file_put_contents($filename, $json_result) !== false) {
                            $success_message = "Student successfully added!";
                            // Clear form fields
                            $student_id = $name = $group = '';
                        } else {
                            $errors[] = "Error saving student data. Please try again.";
                        }
                    }

                } catch (Exception $e) {
                    $errors[] = "An error occurred: " . $e->getMessage();
                }
            }
        }

        // Display errors
        if (!empty($errors)) {
            echo '<div class="errors">';
            echo '<strong>Please fix the following errors:</strong>';
            echo '<ul>';
            foreach ($errors as $error) {
                echo '<li>' . htmlspecialchars($error) . '</li>';
            }
            echo '</ul>';
            echo '</div>';
        }

        // Display success message
        if (!empty($success_message)) {
            echo '<div class="message success">' . htmlspecialchars($success_message) . '</div>';
        }
        ?>
         <form method="POST" action="">
            <div class="form-group">
                <label for="student_id">Student ID:</label>
                <input type="text" id="student_id" name="student_id" value="<?php echo htmlspecialchars($student_id); ?>" required>
            </div>

            <div class="form-group">
                <label for="name">Name:</label>
                <input type="text" id="name" name="name" value="<?php echo htmlspecialchars($name); ?>" required>
            </div>

            <div class="form-group">
                <label for="group">Group:</label>
                <input type="text" id="group" name="group" value="<?php echo htmlspecialchars($group); ?>" required>
            </div>

            <button type="submit">Add Student</button>
        </form>

        <?php
        // Display existing students count
        if (file_exists('students.json')) {
            $json_data = file_get_contents('students.json');
            if ($json_data !== false && $json_data !== '') {
                $students = json_decode($json_data, true);
                if ($students !== null) {
                    echo '<div class="student-info">';
                    echo '<strong>Total students in system: ' . count($students) . '</strong>';
                    echo '</div>';
                }
            }
        }
        ?>
        </div>
</body>
</html>