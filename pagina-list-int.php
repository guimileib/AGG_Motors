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
    <title>Interesses no Anúncio - AGGMOTORS</title>
    <link rel="stylesheet" href="css/global.css">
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

    <main class="main-content">
        <div class="container-interesses">
            <nav class="breadcrumb">
                <a href="index.php">Home</a> > 
                <a href="pagina-list-ad.php">Meus Anúncios</a> > 
                <span>Anúncios com Interesses</span>
            </nav>

            <div class="cabecalho-page">
                <h1>Meus Anúncios com Interesses</h1>
                <p>Visualize todos os seus anúncios que receberam manifestações de interesse</p>
            </div>

            <div class="controles-lista">
                <div class="filtros">
                    <select id="ordenacao" onchange="ordenarAnuncios()">
                        <option value="interesses">Mais Interessados</option>
                        <option value="recente">Mais Recentes</option>
                        <option value="antigo">Mais Antigos</option>
                        <option value="valor-desc">Maior Valor</option>
                        <option value="valor-asc">Menor Valor</option>
                    </select>
                </div>
            </div>

            <div class="lista-anuncios-interesse" id="lista-anuncios-interesse"></div>

            <div class="sem-resultados" id="sem-resultados" style="display: none;">
                <h3>Nenhum anúncio com interesse encontrado</h3>
                <p>Seus anúncios ainda não receberam manifestações de interesse.</p>
                <p>Para que seus anúncios apareçam aqui, outros usuários precisam demonstrar interesse por eles.</p>
                <div class="sem-resultados-actions">
                    <a href="pagina-anuncio.php" class="btn-criar">Criar Novo Anúncio</a>
                    <a href="pagina-list-ad.php" class="btn-ver">Ver Meus Anúncios</a>
                </div>
            </div>
        </div>
    </main>

    <footer class="footer">
        <div class="footer-content">
            <p>&copy; 2025 AGGMOTORS. Todos os direitos reservados.</p>
            <p>Desenvolvido por AGG Group</p>
        </div>
    </footer>

    <script src="js/validation-utils.js"></script>
    <script src="js/app-core.js"></script>
    <script src="js/config.js"></script>
    <script src="js/pagina-list-int.js"></script>
    <script>

        document.addEventListener('DOMContentLoaded', function() {
            const dropdown = document.querySelector('.dropdown');
            const dropdownMenu = document.querySelector('.dropdown-menu');

            if (dropdown && dropdownMenu) {
                dropdown.addEventListener('click', function() {
                    dropdownMenu.classList.toggle('show');
                });


                document.addEventListener('click', function(event) {
                    if (!dropdown.contains(event.target)) {
                        dropdownMenu.classList.remove('show');
                    }
                });
            }
        });
    </script>
</body>
</html>
