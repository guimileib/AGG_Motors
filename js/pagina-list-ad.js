document.addEventListener('DOMContentLoaded', function() {
    carregarAnuncios();

    document.getElementById('btn-abrir-aside')?.addEventListener('click', abrirAside);
    document.getElementById('btn-fechar-aside')?.addEventListener('click', fecharAside);
    document.getElementById('btn-limpar-filtros')?.addEventListener('click', limparFiltros);
});

function carregarAnuncios() {
    fetch('php/controller/PrivateController.php?acao=get_anuncios_usuario')
        .then(resp => resp.json())
        .then(anuncios => {
            const container = document.getElementById('container-card');
            if (!container) return;
            if (!anuncios.length) {
                container.innerHTML = '<p>Você ainda não cadastrou nenhum anúncio.</p>';
                return;
            }
            container.innerHTML = '';
            anuncios.forEach(anuncio => {
                const fotoSrc = anuncio.foto_principal ? `../uploads/${anuncio.foto_principal}` : 'img/error.png';
                container.innerHTML += `
                    <div class="card">
                        <div class="card-image">
                            <img src="${fotoSrc}" alt="Foto do veículo" onerror="this.src='img/error.png'">
                        </div>
                        <div class="card-content">
                            <h3 class="card-title">${anuncio.marca} ${anuncio.modelo} ${anuncio.ano}</h3>
                            <div class="card-info">
                                <div class="info-item">
                                    <span class="info-label">Marca:</span>
                                    <span class="info-value">${anuncio.marca}</span>
                                </div>
                                <div class="info-item">
                                    <span class="info-label">Modelo:</span>
                                    <span class="info-value">${anuncio.modelo}</span>
                                </div>
                                <div class="info-item">
                                    <span class="info-label">Ano:</span>
                                    <span class="info-value">${anuncio.ano}</span>
                                </div>
                                <div class="info-item">
                                    <span class="info-label">KM:</span>
                                    <span class="info-value">${anuncio.quilometragem ? Number(anuncio.quilometragem).toLocaleString('pt-BR') + ' km' : 'N/A'}</span>
                                </div>
                            </div>
                            <div class="card-price">R$ ${anuncio.valor ? Number(anuncio.valor).toLocaleString('pt-BR', {minimumFractionDigits: 2}) : '0,00'}</div>
                            <div class="card-actions">
                                <a class="btn-detalhes" href="pagina-detalhada-ad.php?anuncio_id=${anuncio.id}">Detalhes</a>
                                <a class="btn-interesses" href="pagina-list-int.php?anuncio_id=${anuncio.id}">Interesses</a>
                                <button class="btn-excluir" onclick="excluirAnuncio(${anuncio.id}, this)">Excluir</button>
                            </div>
                        </div>
                    </div>
                `;
            });
        });
}

function excluirAnuncio(anuncio_id, btn) {
    if (!confirm('Tem certeza que deseja excluir este anúncio?')) return;
    fetch('php/controller/PrivateController.php?acao=excluir_anuncio', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ anuncio_id })
    })
    .then(resp => resp.json())
    .then(res => {
        if (res.sucesso) {
            btn.closest('.card').remove();
        } else {
            alert(res.erro || 'Erro ao excluir anúncio.');
        }
    });
}

function limparFiltros() {
    document.querySelectorAll('.submenu a')?.forEach(a => {
        a.classList.remove('selecionado');
    });

    document.querySelectorAll('.submenu')?.forEach(sub => {
        sub.classList.remove('aberto');
    });

    document.querySelectorAll('.filtro-btn')?.forEach(btn => {
        btn.classList.remove('ativo');
        const seta = btn.querySelector('.seta');
        if (seta) seta.textContent = '▼';
    });
}

function fecharAside() {
    const aside = document.getElementById('aside-filtros');
    const btnAbrir = document.getElementById('btn-abrir-aside');

    if (aside && btnAbrir) {
        aside.classList.add('closed');
        btnAbrir.style.display = 'flex';
    }
}

function abrirAside() {
    const aside = document.getElementById('aside-filtros');
    const btnAbrir = document.getElementById('btn-abrir-aside');

    if (aside && btnAbrir) {
        aside.classList.remove('closed');
        btnAbrir.style.display = 'none';
    }
}
