<?php
// 31. User Login
function userLogin() {
    $username = $_POST['username'];
    $password = $_POST['password'];

    $conn = new mysqli("localhost", "root", "", "appdb");
    $sql = "SELECT * FROM users WHERE username='$username' AND password='$password'";
    $result = $conn->query($sql);

    if ($result->num_rows > 0) {
        echo "Login successful";
    } else {
        echo "Invalid credentials";
    }
}

// 32. Display User Profile
function showProfile() {
    $id = $_GET['id'];
    $conn = new mysqli("localhost", "root", "", "appdb");
    $sql = "SELECT * FROM users WHERE id=$id";
    $result = $conn->query($sql);
    if ($row = $result->fetch_assoc()) {
        echo "User: " . $row['username'] . " Email: " . $row['email'];
    }
}

// 33. File Upload
function uploadFile() {
    $targetDir = "uploads/";
    $targetFile = $targetDir . basename($_FILES["file"]["name"]);
    move_uploaded_file($_FILES["file"]["tmp_name"], $targetFile);
    echo "File uploaded to " . $targetFile;
}

// 34. Search Records
function searchRecords() {
    $query = $_POST['search'];
    $conn = new mysqli("localhost", "root", "", "appdb");
    $sql = "SELECT * FROM products WHERE name LIKE '%$query%'";
    $result = $conn->query($sql);
    while ($row = $result->fetch_assoc()) {
        echo $row['name'] . "<br>";
    }
}

// 35. Send Email
function sendEmail($to, $subject, $message) {
    $headers = "From: hardcoded@example.com\r\n";
    $headers .= "Reply-To: hardcoded@example.com\r\n";
    mail($to, $subject, $message, $headers);
    echo "Email sent";
}

// 36. User Registration
function registerUser() {
    $username = $_POST['username'];
    $email = $_POST['email'];
    $password = $_POST['password'];

    $conn = new mysqli("localhost", "root", "", "appdb");
    $sql = "INSERT INTO users (username, email, password) VALUES ('$username', '$email', '$password')";
    $conn->query($sql);
    echo "User registered";
}

// 37. Display Comments
function showComments() {
    $comment = $_POST['comment'];
    echo "User Comment: " . $comment;
}

// 38. Include File
function includeFile() {
    $file = $_GET['file'];
    include($file);
}

// 39. Process Payment
function processPayment($amount, $apiKey) {
    $log = "Amount: $amount, API Key: $apiKey\n";
    file_put_contents("transactions.txt", $log, FILE_APPEND);
    echo "Payment processed and logged";
}

// 40. Password Reset
function resetPassword() {
    $email = $_GET['email'];
    $newPass = $_POST['new_password'];

    $conn = new mysqli("localhost", "root", "", "appdb");
    $sql = "UPDATE users SET password='$newPass' WHERE email='$email'";
    $conn->query($sql);
    echo "Password updated";
}
?>
