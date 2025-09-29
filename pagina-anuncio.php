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
    <title>Criar Anúncio - AGGMOTORS</title>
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
                <a href="pagina-anuncio.php" class="nav-link active">Vender</a>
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
        <div class="form-container">
            <h1>Criar Anúncio de Veículo</h1>

            <form action="php/controller/PrivateController.php?acao=criar_anuncio" method="post" id="form-anuncio" enctype="multipart/form-data">
                <div class="form-grid">
                    <div class="form-column">
                        <div class="form-group">
                            <label for="marca">Marca do Veículo</label>
                            <input type="text" id="marca" name="marca" required minlength="2" maxlength="50"
                                   pattern="[A-Za-z\s]+" title="Marca deve conter apenas letras">
                            <span class="error-message" id="marca-error"></span>
                        </div>

                        <div class="form-group">
                            <label for="modelo">Modelo</label>
                            <input type="text" id="modelo" name="modelo" required minlength="2" maxlength="50"
                                   title="Modelo do veículo">
                            <span class="error-message" id="modelo-error"></span>
                        </div>

                        <div class="form-group">
                            <label for="ano">Ano de Fabricação</label>
                            <input type="number" id="ano" name="ano" min="1900" max="2025" required
                                   title="Ano deve estar entre 1900 e 2025">
                            <span class="error-message" id="ano-error"></span>
                        </div>

                        <div class="form-group">
                            <label for="cor">Cor</label>
                            <input type="text" id="cor" name="cor" required minlength="2" maxlength="30"
                                   pattern="[A-Za-zÀ-ÿ\s]+" title="Cor deve conter apenas letras">
                            <span class="error-message" id="cor-error"></span>
                        </div>
                    </div>

                    <div class="form-column">
                        <div class="form-group">
                            <label for="km">Quilometragem</label>
                            <input type="number" id="km" name="km" min="0" max="9999999" required
                                   title="Quilometragem do veículo">
                            <span class="error-message" id="km-error"></span>
                        </div>

                        <div class="form-group">
                            <label for="valor">Valor (R$)</label>
                            <input type="number" id="valor" name="valor" min="1" step="0.01" max="9999999" required
                                   title="Valor deve ser maior que zero">
                            <span class="error-message" id="valor-error"></span>
                        </div>

                        <div class="form-group">
                            <label for="estado">Estado</label>
                            <select id="estado" name="estado" required title="Selecione o estado">
                                <option value="">Selecione o estado</option>
                                <option value="AC">Acre</option>
                                <option value="AL">Alagoas</option>
                                <option value="AP">Amapá</option>
                                <option value="AM">Amazonas</option>
                                <option value="BA">Bahia</option>
                                <option value="CE">Ceará</option>
                                <option value="DF">Distrito Federal</option>
                                <option value="ES">Espírito Santo</option>
                                <option value="GO">Goiás</option>
                                <option value="MA">Maranhão</option>
                                <option value="MT">Mato Grosso</option>
                                <option value="MS">Mato Grosso do Sul</option>
                                <option value="MG">Minas Gerais</option>
                                <option value="PA">Pará</option>
                                <option value="PB">Paraíba</option>
                                <option value="PR">Paraná</option>
                                <option value="PE">Pernambuco</option>
                                <option value="PI">Piauí</option>
                                <option value="RJ">Rio de Janeiro</option>
                                <option value="RN">Rio Grande do Norte</option>
                                <option value="RS">Rio Grande do Sul</option>
                                <option value="RO">Rondônia</option>
                                <option value="RR">Roraima</option>
                                <option value="SC">Santa Catarina</option>
                                <option value="SP">São Paulo</option>
                                <option value="SE">Sergipe</option>
                                <option value="TO">Tocantins</option>
                            </select>
                            <span class="error-message" id="estado-error"></span>
                        </div>

                        <div class="form-group">
                            <label for="cidade">Cidade</label>
                            <input type="text" id="cidade" name="cidade" required minlength="2" maxlength="100"
                                   pattern="[A-Za-zÀ-ÿ\s]+" title="Cidade deve conter apenas letras">
                            <span class="error-message" id="cidade-error"></span>
                        </div>
                    </div>
                </div>

                <div class="form-group full-width">
                    <label for="descricao">Descrição do Veículo</label>
                    <textarea id="descricao" name="descricao" rows="4" required minlength="10" maxlength="1000"
                              placeholder="Descreva as características e condições do veículo..."></textarea>
                    <span class="error-message" id="descricao-error"></span>
                </div>

                <div class="form-group full-width">
                    <label>Fotos do Veículo (Mínimo 3, Máximo 10)</label>
                    <div class="upload-area" id="uploadArea">
                        <input type="file" id="fotos" name="fotos[]" multiple accept="image/jpeg,image/jpg,image/png" required>
                        <label for="fotos" class="upload-label">
                            <img src="img/upload-icon.png" alt="Ícone de upload" style="display:none;">
                            <span>📸 Clique para adicionar fotos ou arraste aqui</span>
                            <small>Formatos aceitos: JPG, PNG. Tamanho máximo: 5MB por foto</small>
                        </label>
                        <div class="preview-container" id="previewContainer"></div>
                    </div>
                    <span class="error-message" id="fotos-error"></span>
                </div>

                <div class="form-actions">
                    <button type="button" class="cancel-btn">Cancelar</button>
                    <button type="submit" class="submit-btn">Publicar Anúncio</button>
                </div>
            </form>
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
    <script src="js/pagina-anuncio.js"></script>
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
