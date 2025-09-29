<?php
session_start();
if (!isset($_SESSION['usuario_id'])) {
    header('Location: login.html');
    exit();
}
$anuncio_id = $_GET['anuncio_id'] ?? '';
?>

<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="icon" type="image/x-icon" href="img/favicon.png">
    <link rel="shortcut icon" href="img/favicon.png">
    <link rel="apple-touch-icon" href="img/favicon.png">
    <title>Detalhes dos Interesses - AGGMOTORS</title>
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
                <a href="pagina-list-int.php">Anúncios com Interesses</a> > 
                <span>Detalhes dos Interesses</span>
            </nav>

            <div class="info-anuncio">
                <div class="anuncio-resumo">
                    <img src="img/produto.jpg" alt="Foto do veículo" class="foto-anuncio" id="foto-anuncio">
                    <div class="detalhes-anuncio">
                        <h1>Interesses no Anúncio</h1>
                        <h2 id="titulo-anuncio">Carregando...</h2>
                        <div class="info-basica">
                            <span class="preco" id="preco-anuncio">Carregando...</span>
                            <span class="data-publicacao" id="data-publicacao">Carregando...</span>
                        </div>
                    </div>
                </div>
                <div class="estatisticas">
                    <div class="stat-item">
                        <span class="stat-numero" id="total-interesses">0</span>
                        <span class="stat-label">Interessados</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-numero" id="total-visualizacoes">0</span>
                        <span class="stat-label">Visualizações</span>
                    </div>
                </div>
            </div>

            <div class="controles-lista">
                <div class="filtros">
                    <select id="ordenacao" onchange="ordenarInteresses()">
                        <option value="recente">Mais Recentes</option>
                        <option value="antigo">Mais Antigos</option>
                        <option value="nome">Nome A-Z</option>
                        <option value="nome-desc">Nome Z-A</option>
                    </select>
                </div>
            </div>

            <div class="lista-interesses" id="lista-interesses"></div>

            <div class="paginacao">
                <button class="btn-pag" onclick="mudarPagina(1)">« Anterior</button>
                <span class="pagina-atual">Página 1 de 1</span>
                <button class="btn-pag" onclick="mudarPagina(2)">Próxima »</button>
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
    <script src="js/pagina-detalhes-interesse.js"></script>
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
