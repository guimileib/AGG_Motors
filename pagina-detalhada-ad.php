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
    <title>AGGMOTORS - Detalhes do Anúncio</title>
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
        <div class="container-anuncio">
            <nav class="breadcrumb">
                <a href="index.php">Home</a> > 
                <a href="pagina-list-ad.php">Anúncios</a> > 
                <span id="breadcrumb-titulo"></span>
            </nav>

            <div class="titulo-anuncio">
                <h1 id="titulo-anuncio"></h1>
                <div class="preco-principal">
                    <span class="preco" id="preco-anuncio"></span>
                </div>
            </div>

            <div class="conteudo-principal">
                <div class="galeria-container">
                    <div class="foto-principal">
                        <img src="img/error.png" alt="Foto principal do veículo" id="foto-principal">
                    </div>
                    <div class="miniaturas" id="miniaturas"></div>
                </div>

                <div class="info-veiculo">
                    <div class="card-info">
                        <h2>Informações Básicas</h2>
                        <div class="info-grid" id="info-grid"></div>
                    </div>
                    <div class="acoes-anuncio">
                        <a href="#" id="btn-interesse" class="btn-interesse">Tenho Interesse</a>
                    </div>
                </div>
            </div>

            <div class="descricao-detalhada">
                <div class="card-descricao">
                    <h2>Descrição</h2>
                    <p id="descricao-anuncio"></p>
                </div>
            </div>
        </div>
    </main>

    <footer>
        <p>&copy; 2025 AGGMOTORS. Todos os direitos reservados.</p>
        <p>Desenvolvido por AGG Group</p>
    </footer>
    
    <script src="./js/validation-utils.js"></script>
    <script src="js/app-core.js"></script>
    <script src="./js/pagina-detalhada-ad.js"></script>
</body>
</html>
