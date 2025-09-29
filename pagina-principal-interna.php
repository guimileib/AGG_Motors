<?php
session_start();
if (!isset($_SESSION['usuario_id'])) {
    header('Location: login.html');
    exit();
}
?>

<!DOCTYPE html>
<html lang="pt-BR">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="icon" type="image/x-icon" href="img/favicon.png">
    <link rel="shortcut icon" href="img/favicon.png">
    <link rel="apple-touch-icon" href="img/favicon.png">
    <title>AGG Motors pagina principal interna</title>
    <link rel="stylesheet" href="./css/global.css">
</head>

<body>
    <header class="header">
        <nav class="navbar">
            <div class="navbar-brand">
                <a href="index.php">
                    <img src="img/logo_escura.png" alt="AGGMOTORS" class="logo">
                </a>
            </div>
            <div class="navbar-links">
                <a href="index.php" class="nav-link">Comprar</a>
                <a href="pagina-anuncio.php" class="nav-link">Vender</a>
            </div>

            <div class="usuario-logado-container">
                <div class="dropdown-usuario">
                    <span class="usuario-perfil">Perfil</span>
                    <div class="dropdown-menu">
                        <a href="pagina-principal-interna.php">Dashboard</a>
                        <a href="pagina-anuncio.php">Criar Anúncio</a>
                        <a href="pagina-list-ad.php">Meus Anúncios</a>
                        <a href="#" id="btn-logout">Logout</a>
                    </div>
                </div>
            </div>
        </nav>
    </header>

    <main>
        <div class="boxCard">

            <div class="button-link">
                <img src="img/lista.png" alt="Lista de Anúncios">
                <a href="pagina-list-ad.php">Lista anuncios</a>

            </div>

            <div class="button-link">
                <img src="img/message.png" alt="Mensagens">
                <a href="pagina-list-int.php">Lista de Interesse</a>

            </div>

            <div class="button-link">
                <img src="img/carro-para-venda.png" alt="Anunciar Carro">
                <a href="pagina-anuncio.php">Anunciar seu veículo</a>
            </div>

        </div>

    </main>
    <footer>
        <p>&copy; 2025 AGGMOTORS. Todos os direitos reservados.</p>
        <p>Desenvolvido por AGG Group</p>
    </footer>

    <script src="js/app-core.js"></script>
</body>

</html>
