let anunciosData = [];
let ordenacaoAtual = 'interesses';

document.addEventListener('DOMContentLoaded', function() {
    carregarAnunciosComInteresses();
    
    const ordenacao = document.getElementById('ordenacao');
    if (ordenacao) {
        ordenacao.addEventListener('change', ordenarAnuncios);
    }
});

async function carregarAnunciosComInteresses() {
    try {
        CommonUtils.mostrarLoading(true, 'lista-anuncios-interesse');
        
        const response = await fetch('php/controller/PrivateController.php?acao=get_anuncios_com_interesses');
        
        if (!response.ok) {
            throw new Error('Erro na requisição: ' + response.status);
        }
        
        const data = await response.json();
        
        if (!data.sucesso) {
            CommonUtils.mostrarErro(data.erro || 'Erro ao carregar anúncios', 'lista-anuncios-interesse');
            return;
        }
        
        anunciosData = data.anuncios || [];
        renderizarAnuncios();
        
    } catch (error) {
        console.error('Erro ao carregar anúncios:', error);
        CommonUtils.mostrarErro('Erro ao carregar anúncios: ' + error.message, 'lista-anuncios-interesse');
    } finally {
        CommonUtils.mostrarLoading(false, 'lista-anuncios-interesse');
    }
}

function renderizarAnuncios() {
    const container = document.getElementById('lista-anuncios-interesse');
    const semResultados = document.getElementById('sem-resultados');
    
    if (!container || !semResultados) {
        console.error('Containers não encontrados');
        return;
    }
    
    if (!anunciosData || anunciosData.length === 0) {
        container.innerHTML = '';
        semResultados.style.display = 'block';
        return;
    }
    
    semResultados.style.display = 'none';
    
    setTimeout(() => {
        const anunciosOrdenados = ordenarAnunciosData([...anunciosData]);
        
        const htmlCards = anunciosOrdenados.map(anuncio => {
            const foto = anuncio.foto_principal || '';
            const fotoPath = getImageUrl(foto);
            const preco = CommonUtils.formatarPreco(anuncio.valor);
            const dataFormatada = CommonUtils.formatarData(anuncio.data_hora);
            
            return criarCardAnuncio(anuncio, fotoPath, preco, dataFormatada);
        }).join('');
        
        container.innerHTML = htmlCards;
    }, 1000);
}

function criarCardAnuncio(anuncio, fotoPath, preco, dataFormatada) {
    return `
        <div class="anuncio-card-interesse" onclick="verInteressesAnuncio(${anuncio.id})">
            <div class="anuncio-foto">
                <img src="${fotoPath}" alt="${anuncio.marca} ${anuncio.modelo}" 
                     onerror="this.src=getImageUrl('')">
                <div class="badge-interesses">
                    <span>${anuncio.total_interesses}</span>
                    <small>interesse${anuncio.total_interesses > 1 ? 's' : ''}</small>
                </div>
            </div>
            <div class="anuncio-info">
                <h3>${anuncio.marca} ${anuncio.modelo}</h3>
                <div class="anuncio-detalhes">
                    <span class="ano">${anuncio.ano}</span>
                    <span class="cor">${anuncio.cor}</span>
                    <span class="km">${Number(anuncio.quilometragem).toLocaleString('pt-BR')} km</span>
                </div>
                <div class="anuncio-preco">
                    <span class="preco">${preco}</span>
                </div>
                <div class="anuncio-footer">
                    <span class="localizacao">${anuncio.cidade}, ${anuncio.estado}</span>
                    <span class="data">Publicado em ${dataFormatada}</span>
                </div>
            </div>
            <div class="anuncio-actions">
                <button class="btn-ver-interesses" onclick="event.stopPropagation(); verInteressesAnuncio(${anuncio.id})">
                    Ver Interesses
                </button>
            </div>
        </div>
    `;
}

function ordenarAnuncios() {
    ordenacaoAtual = document.getElementById('ordenacao').value;
    renderizarAnuncios();
}

function ordenarAnunciosData(anuncios) {
    return anuncios.sort((a, b) => {
        switch (ordenacaoAtual) {
            case 'interesses':
                return b.total_interesses - a.total_interesses;
            case 'recente':
                return new Date(b.data_hora) - new Date(a.data_hora);
            case 'antigo':
                return new Date(a.data_hora) - new Date(b.data_hora);
            case 'valor-desc':
                return b.valor - a.valor;
            case 'valor-asc':
                return a.valor - b.valor;
            default:
                return b.total_interesses - a.total_interesses;
        }
    });
}

function verInteressesAnuncio(anuncioId) {
    window.location.href = 'pagina-detalhes-interesse.php?anuncio_id=' + anuncioId;
}

