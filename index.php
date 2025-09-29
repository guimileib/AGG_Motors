<?php
session_start();
$usuario = isset($_SESSION['usuario_id']) ? [
    'id' => $_SESSION['usuario_id'],
    'nome' => $_SESSION['usuario_nome'] ?? ''
] : null;
?>
<!DOCTYPE html>
<html lang="pt-BR">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="icon" type="image/x-icon" href="img/favicon.png">
    <link rel="shortcut icon" href="img/favicon.png">
    <link rel="apple-touch-icon" href="img/favicon.png">
    <script src="./js/config.js"></script>
    <script src="./js/validation-utils.js"></script>
    <script src="./js/app-core.js"></script>
    <script src="./js/index.js"></script>
    <link rel="stylesheet" href="./css/global.css">
    <title>AGGMOTORS</title>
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

            <div class="entrar-container" id="header-nao-logado" <?php echo $usuario ? 'style="display: none;"' : ''; ?>>
                <span class="buttonEntrar" id="btnEntrar">Entrar</span>
                <div class="modalEntrar">
                    <a href="login.html" class="modal-option">Login</a>
                    <a href="cadastro.html" class="modal-option">Cadastrar</a>
                </div>
            </div>

            <div class="usuario-logado-container" id="header-logado" <?php echo !$usuario ? 'style="display: none;"' : ''; ?>>
                <div class="dropdown-usuario">
                    <span class="usuario-perfil" id="usuario-perfil">Perfil</span>
                    <div class="dropdown-menu" id="dropdown-menu">
                        <a href="pagina-principal-interna.php">Área do vendedor</a>
                        <a href="#" id="btn-logout">Logout</a>
                    </div>
                </div>
            </div>
        </nav>
    </header>

    <main>
        <form action="FiltroCarro.php" method="post">
            <div class="CaixaFiltro">
                <div>
                    <select id="Marca" name="Marca" hidden></select>
                    <a href="#" class="custom-select-link" data-target="Marca">
                        <span class="selected-text">Marca</span>
                    </a>
                    <div class="modalSelect" id="modal-Marca"></div>
                </div>
                <div>
                    <select id="Modelo" name="Modelo" hidden></select>
                    <a href="#" class="custom-select-link" data-target="Modelo">
                        <span class="selected-text">Modelo</span>
                    </a>
                    <div class="modalSelect" id="modal-Modelo"></div>
                </div>
                <div>
                    <select id="Localizacao" name="Localizacao" hidden></select>
                    <a href="#" class="custom-select-link" data-target="Localizacao">
                        <span class="selected-text">Localização</span>
                    </a>
                    <div class="modalSelect" id="modal-Localizacao"></div>
                </div>
                <div>
                    <button type="submit" class="btn-filtrar">
                        <span>🔍 Buscar</span>
                    </button>
                </div>
            </div>
        </form>

        <div class="boxCard">
            
        </div>
    </main>

    <footer class="footer">
        <div class="footer-content">
            <p>&copy; 2025 AGGMOTORS. Todos os direitos reservados.</p>
            <p>Desenvolvido por AGG Group</p>
        </div>
    </footer>

</body>

</html>
