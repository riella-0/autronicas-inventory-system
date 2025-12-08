<?php
/**
 * Production Configuration Template
 * 
 * Copy this to config.php for production deployment
 */

// Database configuration - UPDATE THESE!
define('DB_HOST', 'localhost');
define('DB_NAME', 'autronicas_db');
define('DB_USER', 'your_db_user');
define('DB_PASS', 'your_secure_password');
define('DB_CHARSET', 'utf8mb4');

// Session configuration
define('SESSION_LIFETIME', 3600);

// Application settings
define('APP_NAME', 'Autronicas Inventory Management System');
define('BASE_URL', 'https://yourdomain.com/'); // Your production URL

// JWT Secret - Generate with: openssl rand -hex 32
define('JWT_SECRET', 'GENERATE_A_STRONG_RANDOM_STRING_HERE');
define('JWT_EXPIRATION', 86400); // 24 hours

// CORS - Your production frontend URL
define('CORS_ORIGIN', 'https://yourdomain.com');

// Error reporting - DISABLED in production
error_reporting(0);
ini_set('display_errors', 0);
ini_set('log_errors', 1);
ini_set('error_log', __DIR__ . '/logs/php-errors.log');
?>

