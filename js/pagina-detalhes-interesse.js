let interessesData = [];
let filtroAtual = 'todos';
let ordenacaoAtual = 'recente';
let paginaAtual = 1;
let totalPaginas = 1;

document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const anuncioId = urlParams.get('anuncio_id');
    
    if (anuncioId) {
        verificarAnuncioECarregarInteresses(anuncioId);
    } else {
        mostrarSemAnuncio();
    }
    
    document.getElementById('ordenacao').addEventListener('change', ordenarInteresses);
});

async function verificarAnuncioECarregarInteresses(anuncioId) {
    try {
        CommonUtils.mostrarLoading(true, 'content-area');
        
        const response = await fetch(`php/controller/PrivateController.php?acao=buscar_interesses&anuncio_id=${anuncioId}`);
        
        if (!response.ok) {
            if (response.status === 403) {
                mostrarSemAnuncio('Este anúncio não pertence a você ou não existe.');
                return;
            }
            throw new Error(`Erro HTTP: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (!data.success) {
            if (data.message && data.message.includes('não encontrado')) {
                mostrarSemAnuncio('Você não tem anúncios ou este anúncio não existe.');
                return;
            }
            CommonUtils.mostrarErro(data.message || 'Erro ao carregar dados', 'content-area');
            return;
        }
        
        if (data.total === 0) {
            mostrarSemInteresses();
            if (data.anuncio) {
                atualizarInterfaceAnuncio(data.anuncio);
            }
        } else {
            atualizarInterfaceAnuncio(data.anuncio);
            atualizarEstatisticas(data.total, data.anuncio.visualizacoes || 0);
            renderizarInteresses(data.interesses);
            atualizarPaginacao(data.paginacao || { pagina_atual: 1, total_paginas: 1 });
            interessesData = data.interesses;
        }
        
    } catch (error) {
        console.error('Erro ao carregar interesses:', error);
        CommonUtils.mostrarErro('Erro ao conectar com o servidor', 'content-area');
    } finally {
        CommonUtils.mostrarLoading(false, 'content-area');
    }
}

function mostrarSemAnuncio(mensagem = 'Você não tem anúncios.') {
    const container = document.getElementById('lista-interesses');
    const infoAnuncio = document.querySelector('.info-anuncio');
    
    if (infoAnuncio) {
        infoAnuncio.style.display = 'none';
    }
    
    const controles = document.querySelector('.controles-lista');
    if (controles) {
        controles.style.display = 'none';
    }
    
    const paginacao = document.querySelector('.paginacao');
    if (paginacao) {
        paginacao.style.display = 'none';
    }
    
    container.innerHTML = `
        <div class="sem-anuncios">
            <div class="icone-vazio">📋</div>
            <h3>Nenhum anúncio encontrado</h3>
            <p>${mensagem}</p>
            <a href="pagina-anuncio.php" class="btn-criar-anuncio">Criar Primeiro Anúncio</a>
        </div>
    `;
}

function mostrarSemInteresses() {
    const container = document.getElementById('lista-interesses');
    
    container.innerHTML = `
        <div class="sem-interesses">
            <div class="icone-vazio">📭</div>
            <h3>Você não tem mensagens de interesse</h3>
            <p>Ainda não há interesses registrados para este anúncio. Compartilhe seu anúncio para atrair mais interessados!</p>
            <div class="acoes-promocao">
                <a href="pagina-detalhada-ad.php?anuncio_id=${new URLSearchParams(window.location.search).get('anuncio_id')}" class="btn-ver-anuncio">Ver Anúncio Público</a>
                <button class="btn-compartilhar" onclick="compartilharAnuncio()">Compartilhar Anúncio</button>
            </div>
        </div>
    `;
}

async function carregarDadosInteresses(anuncioId, pagina = 1) {
    return verificarAnuncioECarregarInteresses(anuncioId);
}

function atualizarInterfaceAnuncio(anuncio) {
    const fotoAnuncio = document.getElementById('foto-anuncio');
    if (anuncio.foto_principal) {
        fotoAnuncio.src = getImageUrl(anuncio.foto_principal);
        fotoAnuncio.onerror = function() { this.src = getImageUrl(''); };
    } else {
        fotoAnuncio.src = getImageUrl('');
    }
    
    const titulo = `${anuncio.marca} ${anuncio.modelo} ${anuncio.ano}`;
    document.getElementById('titulo-anuncio').textContent = titulo;
    
    const valorFormatado = anuncio.valor ? Number(anuncio.valor).toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }) : 'R$ 0,00';
    document.getElementById('preco-anuncio').textContent = valorFormatado;
    
    const dataPublicacao = anuncio.data_hora ? 
        new Date(anuncio.data_hora).toLocaleDateString('pt-BR') : 
        'Data não disponível';
    document.getElementById('data-publicacao').textContent = `Publicado em ${dataPublicacao}`;
}

function atualizarEstatisticas(totalInteresses, visualizacoes) {
    document.getElementById('total-interesses').textContent = totalInteresses;
    document.getElementById('total-visualizacoes').textContent = visualizacoes || 0;
}

function renderizarInteresses(interesses) {
    const container = document.getElementById('lista-interesses');
    
    if (interesses.length === 0) {
        container.innerHTML = `
            <div class="sem-interesses">
                <div class="icone-vazio">📭</div>
                <h3>Nenhum interesse encontrado</h3>
                <p>Ainda não há interesses registrados para este anúncio.</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = interesses.map(interesse => `
        <div class="card-interesse" data-id="${interesse.id}">
            <div class="interesse-header">
                <div class="interesse-info">
                    <h3 class="nome-interessado">${interesse.nome}</h3>
                    <div class="contato-info">
                        <span class="telefone">📞 ${interesse.telefone}</span>
                    </div>
                </div>
            </div>
            
            ${interesse.mensagem ? `
                <div class="mensagem-interesse">
                    <h4>Mensagem:</h4>
                    <p>${interesse.mensagem}</p>
                </div>
            ` : ''}
            
            <div class="acoes-interesse">
                <button class="btn-acao btn-contatar" onclick="abrirContato('${interesse.telefone}')">
                    📞 Contatar
                </button>
                <button class="btn-acao btn-whatsapp" onclick="abrirWhatsApp('${interesse.telefone}', '${interesse.nome}')">
                    💬 WhatsApp
                </button>
            </div>
        </div>
    `).join('');
}

function ordenarInteresses() {
    ordenacaoAtual = document.getElementById('ordenacao').value;
    paginaAtual = 1;
    const urlParams = new URLSearchParams(window.location.search);
    const anuncioId = urlParams.get('anuncio_id');
    verificarAnuncioECarregarInteresses(anuncioId);
}

function atualizarPaginacao(paginacao) {
    paginaAtual = paginacao.pagina_atual;
    totalPaginas = paginacao.total_paginas;
    
    const paginacaoElement = document.querySelector('.paginacao');
    const btnAnterior = paginacaoElement.querySelector('.btn-pag:first-child');
    const btnProxima = paginacaoElement.querySelector('.btn-pag:last-child');
    const paginaAtualElement = paginacaoElement.querySelector('.pagina-atual');
    
    paginaAtualElement.textContent = `Página ${paginaAtual} de ${totalPaginas}`;
    
    btnAnterior.disabled = paginaAtual <= 1;
    btnProxima.disabled = paginaAtual >= totalPaginas;
    
    btnAnterior.onclick = () => mudarPagina(paginaAtual - 1);
    btnProxima.onclick = () => mudarPagina(paginaAtual + 1);
}

function mudarPagina(novaPagina) {
    if (novaPagina < 1 || novaPagina > totalPaginas) return;
    
    const urlParams = new URLSearchParams(window.location.search);
    const anuncioId = urlParams.get('anuncio_id');
    carregarDadosInteresses(anuncioId, novaPagina);
}

function abrirContato(telefone) {
    window.open(`tel:${telefone}`, '_self');
}

function abrirWhatsApp(telefone, nome) {
    const telefoneNumeros = telefone.replace(/\D/g, '');
    const mensagem = encodeURIComponent(`Olá ${nome}! Vi seu interesse no meu veículo anunciado na AGGMOTORS. Vamos conversar?`);
    window.open(`https://wa.me/55${telefoneNumeros}?text=${mensagem}`, '_blank');
}


function compartilharAnuncio() {
    const anuncioId = new URLSearchParams(window.location.search).get('anuncio_id');
    const url = `${window.location.origin}/pagina-detalhada-ad.php?id=${anuncioId}`;
    
    if (navigator.share) {
        navigator.share({
            title: 'Confira este veículo na AGGMOTORS',
            url: url
        });
    } else {
        navigator.clipboard.writeText(url).then(() => {
            alert('Link copiado para a área de transferência!');
        }).catch(() => {
            alert('Erro ao copiar link');
        });
    }
}
