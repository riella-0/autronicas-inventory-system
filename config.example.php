<?php
/**
 * Configuration Example File
 * 
 * Copy this file to config.php and update with your production values
 * NEVER commit config.php to version control
 */

// Database configuration
define('DB_HOST', 'localhost');
define('DB_NAME', 'autronicas_db');
define('DB_USER', 'root');
define('DB_PASS', ''); // Change this in production!
define('DB_CHARSET', 'utf8mb4');

// Session configuration
define('SESSION_LIFETIME', 3600); // 1 hour

// Application settings
define('APP_NAME', 'Autronicas Inventory Management System');
define('BASE_URL', 'http://localhost/'); // Change to your production URL

// JWT Secret - MUST be changed in production!
// Generate a strong random string: openssl rand -hex 32
define('JWT_SECRET', 'CHANGE_THIS_TO_A_RANDOM_STRING_IN_PRODUCTION');
define('JWT_EXPIRATION', 86400); // 24 hours in seconds

// CORS - Set to your production frontend URL
define('CORS_ORIGIN', 'http://localhost:3000'); // Change to your production frontend URL

// Error reporting
// Set to 0 in production to hide errors from users
error_reporting(E_ALL);
ini_set('display_errors', 1); // Set to 0 in production
?>

