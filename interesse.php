<?php
session_start();

?>
<!DOCTYPE html>
<html lang="pt-BR">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="icon" type="image/x-icon" href="img/favicon.png">
    <link rel="shortcut icon" href="img/favicon.png">
    <link rel="apple-touch-icon" href="img/favicon.png">
    <link rel="stylesheet" href="./css/global.css">
    <title>AGGMOTORS - Registrar Interesse</title>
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
                <?php if (isset($_SESSION['usuario_id'])): ?>
                    <a href="pagina-anuncio.php" class="nav-link">Vender</a>
                <?php endif; ?>
            </div>

            <?php if (isset($_SESSION['usuario_id'])): ?>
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
            <?php else: ?>
            <div class="navbar-links">
                <a href="login.html" class="nav-link">Login</a>
                <a href="cadastro.html" class="nav-link">Cadastrar</a>
            </div>
            <?php endif; ?>
        </nav>
    </header>
    <main>
        <div class="form-container">
            <form action="#" method="post" class="form-box" id="form-interesse">
                <h2>Registrar Interesse no Veículo</h2>
                <h3 id="titulo-anuncio"></h3>
                <div class="input-group">
                    <label for="nome">Seu Nome</label>
                    <input type="text" id="nome" name="nome" required minlength="2" maxlength="100"
                           pattern="[A-Za-zÀ-ÿ\s]+" title="Nome deve conter apenas letras">
                    <span class="error-message" id="nome-error"></span>
                </div>
                <div class="input-group">
                    <label for="telefone">Seu Telefone</label>
                    <input type="tel" id="telefone" name="telefone" required
                           placeholder="(11) 99999-9999"
                           title="Formato: (11) 99999-9999">
                    <span class="error-message" id="telefone-error"></span>
                </div>
                <div class="input-group">
                    <label for="mensagem">Mensagem</label>
                    <textarea id="mensagem" name="mensagem" rows="4" required 
                              minlength="10" maxlength="500"
                              placeholder="Conte mais sobre seu interesse no veículo..."></textarea>
                    <span class="error-message" id="mensagem-error"></span>
                    <div class="char-counter" id="mensagem-counter">0/500 caracteres</div>
                </div>
                <button type="submit" class="form-button">Enviar Mensagem</button>
            </form>
        </div>
    </main>
    <footer>
        <p>&copy; 2025 AGGMOTORS. Todos os direitos reservados.</p>
        <p>Desenvolvido por AGG Group</p>
    </footer>
    
    <script src="js/validation-utils.js"></script>
    <script src="js/interesse.js"></script>
</body>

</html>
