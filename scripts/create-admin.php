<?php
// Provision the first administrator in a freshly imported database.
if (PHP_SAPI !== 'cli') {
    http_response_code(404);
    exit;
}

if ($argc !== 3) {
    fwrite(STDERR, "Usage: php scripts/create-admin.php <username> <display-name>\n");
    exit(1);
}

$username = $argv[1];
$name = $argv[2];
$password = getenv('ADMIN_PASSWORD');

if (!preg_match('/^[a-zA-Z0-9_.-]{1,50}$/D', $username) || trim($name) === '' || strlen($name) > 50) {
    fwrite(STDERR, "Use a username of up to 50 letters, digits, dots, hyphens or underscores and a display name of up to 50 bytes.\n");
    exit(1);
}
if ($password === false || strlen($password) < 12 || strlen($password) > 72 || strpos($password, "\0") !== false) {
    fwrite(STDERR, "Set ADMIN_PASSWORD to a unique password of 12–72 bytes.\n");
    exit(1);
}
if (!extension_loaded('mysqli')) {
    fwrite(STDERR, "The mysqli PHP extension is required.\n");
    exit(1);
}

define('BASEPATH', dirname(__DIR__) . '/system/');
define('ENVIRONMENT', 'production');
require dirname(__DIR__) . '/application/config/database.php';
$settings = $db[$active_group];

mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);
try {
    $connection = new mysqli($settings['hostname'], $settings['username'], $settings['password'], $settings['database'], $settings['port']);
    $connection->set_charset('utf8mb4');
    $connection->begin_transaction();
    $result = $connection->query('SELECT COUNT(*) FROM admin');
    if ((int) $result->fetch_row()[0] !== 0) {
        $connection->rollback();
        fwrite(STDERR, "An administrator already exists. Use the application to manage additional accounts.\n");
        exit(1);
    }
    $hash = password_hash($password, PASSWORD_BCRYPT);
    $token = '';
    $picture = 'male.png';
    $description = '';
    $statement = $connection->prepare('INSERT INTO admin (username, password, name, picture, description, addition, edit, deletion, login_key) VALUES (?, ?, ?, ?, ?, 0, 0, 0, ?)');
    $statement->bind_param('ssssss', $username, $hash, $name, $picture, $description, $token);
    $statement->execute();
    $connection->commit();
    echo "Administrator created.\n";
} catch (Throwable $error) {
    fwrite(STDERR, "Administrator setup failed. Check the database configuration and imported schema.\n");
    exit(1);
}
