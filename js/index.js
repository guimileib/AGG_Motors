document.addEventListener('DOMContentLoaded', function() {
    carregarMarcas();
    carregarAnuncios();

    function carregarMarcas() {
        fetch('php/controller/PublicController.php?acao=get_marcas')
            .then(response => response.json())
            .then(marcas => {
                const select = document.getElementById('Marca');
                const modal = document.getElementById('modal-Marca');
                
                select.innerHTML = '<option value="">Marca</option>';
                modal.innerHTML = '';
                
                marcas.forEach(marca => {
                    const option = document.createElement('option');
                    option.value = marca;
                    option.textContent = marca;
                    select.appendChild(option);
                    
                    const div = document.createElement('div');
                    div.className = 'option';
                    div.textContent = marca;
                    div.onclick = () => selecionarOpcao('Marca', marca);
                    modal.appendChild(div);
                });
            })
            .catch(error => console.error('Erro ao carregar marcas:', error));
    }

    function carregarAnuncios() {
        fetch('php/controller/PublicController.php?acao=get_anuncios_filtrados')
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                return response.text();
            })
            .then(text => {
                try {
                    const anuncios = JSON.parse(text);
                    const container = document.querySelector('.boxCard');
                    container.innerHTML = '';
                    
                    if (!anuncios || anuncios.length === 0) {
                        container.innerHTML = '<p>Nenhum anúncio encontrado.</p>';
                        return;
                    }
                    
                    anuncios.forEach(anuncio => {
                        const fotoSrc = anuncio.foto_principal ? getImageUrl(anuncio.foto_principal) : 'img/error.png';
                        const card = document.createElement('div');
                        card.className = 'card';
                        card.innerHTML = `
                            <div class="card-image">
                                <img src="${fotoSrc}" alt="Foto do veículo" onerror="this.src='img/error.png'">
                            </div>
                            <div class="card-content">
                                <div class="card-header">
                                    <h3 class="card-title">${anuncio.marca} ${anuncio.modelo}</h3>
                                </div>
                                <p class="card-price">R$ ${Number(anuncio.valor).toLocaleString('pt-BR', {minimumFractionDigits: 2})}</p>
                                <div class="card-details">
                                    <p class="card-location">📍 ${anuncio.cidade} - ${anuncio.estado}</p>  
                                </div>
                                <div class="card-details">
                                    <p class="card-date">📅 ${anuncio.ano}</p>
                                </div>
                                <div class="card-actions">
                                    <a href="pagina-detalhada-ad.php?anuncio_id=${anuncio.id}" class="btn-detalhes">Ver Detalhes</a>
                                </div>
                            </div>
                        `;
                        container.appendChild(card);
                    });
                } catch (parseError) {
                    console.error('Erro ao fazer parse do JSON:', parseError);
                    console.error('Texto recebido:', text);
                    document.querySelector('.boxCard').innerHTML = '<p>Erro ao processar dados dos anúncios.</p>';
                }
            })
            .catch(error => {
                console.error('Erro ao carregar anúncios:', error);
                document.querySelector('.boxCard').innerHTML = '<p>Erro ao carregar anúncios. Verifique o console para mais detalhes.</p>';
            });
    }

    function selecionarOpcao(tipo, valor) {
        const select = document.getElementById(tipo);
        const link = document.querySelector(`.custom-select-link[data-target="${tipo}"]`);
        const selectedText = link.querySelector('.selected-text');
        
        select.value = valor;
        selectedText.textContent = valor;
        document.getElementById(`modal-${tipo}`).classList.remove('show');
        
        if (tipo === 'Marca') {
            carregarModelos(valor);
        } else if (tipo === 'Modelo') {
            carregarCidades();
        }
        filtrarAnuncios();
    }

    function carregarModelos(marca) {
        if (!marca) return;
        
        fetch(`php/controller/PublicController.php?acao=get_modelos&marca=${encodeURIComponent(marca)}`)
            .then(response => response.json())
            .then(modelos => {
                const select = document.getElementById('Modelo');
                const modal = document.getElementById('modal-Modelo');
                
                select.innerHTML = '<option value="">Modelo</option>';
                modal.innerHTML = '';
                
                modelos.forEach(modelo => {
                    const option = document.createElement('option');
                    option.value = modelo;
                    option.textContent = modelo;
                    select.appendChild(option);
                    
                    const div = document.createElement('div');
                    div.className = 'option';
                    div.textContent = modelo;
                    div.onclick = () => selecionarOpcao('Modelo', modelo);
                    modal.appendChild(div);
                });
            })
            .catch(error => console.error('Erro ao carregar modelos:', error));
    }

    function carregarCidades() {
        const marca = document.getElementById('Marca').value;
        const modelo = document.getElementById('Modelo').value;
        
        if (!marca || !modelo) return;
        
        fetch(`php/controller/PublicController.php?acao=get_cidades&marca=${encodeURIComponent(marca)}&modelo=${encodeURIComponent(modelo)}`)
            .then(response => response.json())
            .then(cidades => {
                const select = document.getElementById('Localizacao');
                const modal = document.getElementById('modal-Localizacao');
                
                select.innerHTML = '<option value="">Localização</option>';
                modal.innerHTML = '';
                
                cidades.forEach(cidade => {
                    const option = document.createElement('option');
                    option.value = cidade;
                    option.textContent = cidade;
                    select.appendChild(option);
                    
                    const div = document.createElement('div');
                    div.className = 'option';
                    div.textContent = cidade;
                    div.onclick = () => selecionarOpcao('Localizacao', cidade);
                    modal.appendChild(div);
                });
            })
            .catch(error => console.error('Erro ao carregar cidades:', error));
    }

    function filtrarAnuncios() {
        const marca = document.getElementById('Marca').value;
        const modelo = document.getElementById('Modelo').value;
        const cidade = document.getElementById('Localizacao').value;
        
        let url = 'php/controller/PublicController.php?acao=get_anuncios_filtrados';
        const params = [];
        
        if (marca) params.push(`marca=${encodeURIComponent(marca)}`);
        if (modelo) params.push(`modelo=${encodeURIComponent(modelo)}`);
        if (cidade) params.push(`cidade=${encodeURIComponent(cidade)}`);
        
        if (params.length > 0) {
            url += '&' + params.join('&');
        }
        
        fetch(url)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                return response.text();
            })
            .then(text => {
                try {
                    const anuncios = JSON.parse(text);
                    const container = document.querySelector('.boxCard');
                    container.innerHTML = '';
                    
                    if (!anuncios || anuncios.length === 0) {
                        container.innerHTML = '<p>Nenhum anúncio encontrado com os filtros selecionados.</p>';
                        return;
                    }
                    
                    anuncios.forEach(anuncio => {
                        const fotoSrc = anuncio.foto_principal ? getImageUrl(anuncio.foto_principal) : 'img/error.png';
                        const card = document.createElement('div');
                        card.className = 'card';
                        card.innerHTML = `
                            <div class="card-image">
                                <img src="${fotoSrc}" alt="Foto do veículo" onerror="this.src='img/error.png'">
                            </div>
                            <div class="card-content">
                                <div class="card-header">
                                    <h3 class="card-title">${anuncio.marca} ${anuncio.modelo}</h3>
                                </div>
                                <p class="card-price">R$ ${Number(anuncio.valor).toLocaleString('pt-BR', {minimumFractionDigits: 2})}</p>
                                <div class="card-details">
                                    <p class="card-location">📍 ${anuncio.cidade} - ${anuncio.estado}</p>  
                                </div>
                                <div class="card-details">
                                    <p class="card-date">📅 ${anuncio.ano}</p>
                                </div>
                                <div class="card-actions">
                                    <a href="pagina-detalhada-ad.php?anuncio_id=${anuncio.id}" class="btn-detalhes">Ver Detalhes</a>
                                </div>
                            </div>
                        `;
                        container.appendChild(card);
                    });
                } catch (parseError) {
                    console.error('Erro ao fazer parse do JSON (filtro):', parseError);
                    console.error('Texto recebido (filtro):', text);
                    document.querySelector('.boxCard').innerHTML = '<p>Erro ao processar dados dos anúncios filtrados.</p>';
                }
            })
            .catch(error => {
                console.error('Erro ao filtrar anúncios:', error);
                document.querySelector('.boxCard').innerHTML = '<p>Erro ao carregar anúncios filtrados. Verifique o console para mais detalhes.</p>';
            });
    }

    function closeAllModals() {
        document.querySelectorAll('.modalSelect').forEach(modal => {
            modal.classList.remove('show');
        });
    }

    document.querySelectorAll('.custom-select-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('data-target');
            const modal = document.getElementById(`modal-${targetId}`);
            closeAllModals();
            modal.classList.toggle('show');
        });
    });

    document.addEventListener('click', function(e) {
        if (!e.target.closest('.custom-select-link') && !e.target.closest('.modalSelect')) {
            closeAllModals();
        }
    });

    document.querySelector('.btn-filtrar').addEventListener('click', function(e) {
        e.preventDefault();
        filtrarAnuncios();
    });
});
