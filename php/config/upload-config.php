<?php

if ($_SERVER['HTTP_HOST'] === 'localhost' || strpos($_SERVER['HTTP_HOST'], '127.0.0.1') !== false) {
    define('BASE_URL', 'http://localhost/TrabalhoPPI/');
    define('UPLOAD_PATH', __DIR__ . '/../../uploads/');
    define('UPLOAD_URL', BASE_URL . 'uploads/');
} 
else {
    $protocol = isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on' ? 'https' : 'http';
    $host = $_SERVER['HTTP_HOST'];
    define('BASE_URL', $protocol . '://' . $host . '/');
    define('UPLOAD_PATH', $_SERVER['DOCUMENT_ROOT'] . '/uploads/');
    define('UPLOAD_URL', BASE_URL . 'uploads/');
}

define('ALLOWED_EXTENSIONS', ['jpg', 'jpeg', 'png', 'gif', 'webp']);

define('MAX_FILE_SIZE', 5 * 1024 * 1024);

function validateUpload($file) {
    $errors = [];
    
    if ($file['error'] !== UPLOAD_ERR_OK) {
        $errors[] = 'Erro no upload do arquivo';
        return $errors;
    }
    
    if ($file['size'] > MAX_FILE_SIZE) {
        $errors[] = 'Arquivo muito grande. Máximo 5MB permitido';
    }
    
    $extension = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
    if (!in_array($extension, ALLOWED_EXTENSIONS)) {
        $errors[] = 'Tipo de arquivo não permitido. Use: ' . implode(', ', ALLOWED_EXTENSIONS);
    }
    
    $imageInfo = getimagesize($file['tmp_name']);
    if ($imageInfo === false) {
        $errors[] = 'Arquivo não é uma imagem válida';
    }
    
    return $errors;
}

function generateUniqueFileName($originalName) {
    $extension = strtolower(pathinfo($originalName, PATHINFO_EXTENSION));
    return uniqid('img_', true) . '_' . time() . '.' . $extension;
}

function resizeImage($sourcePath, $targetPath, $maxWidth = 800, $maxHeight = 600, $quality = 85) {
    $imageInfo = getimagesize($sourcePath);
    $width = $imageInfo[0];
    $height = $imageInfo[1];
    $type = $imageInfo[2];
    
    $ratio = min($maxWidth / $width, $maxHeight / $height);
    $newWidth = intval($width * $ratio);
    $newHeight = intval($height * $ratio);
    
    switch ($type) {
        case IMAGETYPE_JPEG:
            $source = imagecreatefromjpeg($sourcePath);
            break;
        case IMAGETYPE_PNG:
            $source = imagecreatefrompng($sourcePath);
            break;
        case IMAGETYPE_GIF:
            $source = imagecreatefromgif($sourcePath);
            break;
        default:
            return false;
    }
    
    $target = imagecreatetruecolor($newWidth, $newHeight);
    
    if ($type == IMAGETYPE_PNG) {
        imagealphablending($target, false);
        imagesavealpha($target, true);
        $transparent = imagecolorallocatealpha($target, 255, 255, 255, 127);
        imagefilledrectangle($target, 0, 0, $newWidth, $newHeight, $transparent);
    }
    
    imagecopyresampled($target, $source, 0, 0, 0, 0, $newWidth, $newHeight, $width, $height);
    
    switch ($type) {
        case IMAGETYPE_JPEG:
            imagejpeg($target, $targetPath, $quality);
            break;
        case IMAGETYPE_PNG:
            imagepng($target, $targetPath);
            break;
        case IMAGETYPE_GIF:
            imagegif($target, $targetPath);
            break;
    }
    
    imagedestroy($source);
    imagedestroy($target);
    
    return true;
}
?>
