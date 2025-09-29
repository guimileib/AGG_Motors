document.addEventListener('DOMContentLoaded', function() {
    const params = new URLSearchParams(window.location.search);
    const anuncio_id = params.get('anuncio_id');
    
    if (!anuncio_id) {
        alert('ID do anúncio não informado');
        window.location.href = 'pagina-list-ad.php';
        return;
    }

    fetch('php/controller/PrivateController.php?acao=get_anuncio&id=' + encodeURIComponent(anuncio_id))
        .then(resp => resp.json())
        .then(anuncio => {
            if (!anuncio || anuncio.erro) {
                document.getElementById('titulo-anuncio').textContent = 'Anúncio não encontrado';
                alert('Anúncio não encontrado');
                return;
            }

            document.getElementById('titulo-anuncio').textContent = `${anuncio.marca} ${anuncio.modelo} ${anuncio.ano}`;
            
            const valorFormatado = anuncio.valor ? Number(anuncio.valor).toLocaleString('pt-BR', {minimumFractionDigits: 2}) : '0,00';
            document.getElementById('preco-anuncio').textContent = `R$ ${valorFormatado}`;
            
            document.getElementById('descricao-anuncio').textContent = anuncio.descricao || 'Sem descrição disponível';

            const dataFormatada = anuncio.data_hora ? 
                new Date(anuncio.data_hora).toLocaleDateString('pt-BR', {timeZone: 'America/Sao_Paulo'}) : 
                'Data não disponível';
                
            document.getElementById('info-grid').innerHTML = `
                <div class="info-item"><span class="label">Marca:</span><span class="valor">${anuncio.marca}</span></div>
                <div class="info-item"><span class="label">Modelo:</span><span class="valor">${anuncio.modelo}</span></div>
                <div class="info-item"><span class="label">Ano:</span><span class="valor">${anuncio.ano}</span></div>
                <div class="info-item"><span class="label">Cor:</span><span class="valor">${anuncio.cor}</span></div>
                <div class="info-item"><span class="label">Quilometragem:</span><span class="valor">${Number(anuncio.quilometragem || 0).toLocaleString('pt-BR')} km</span></div>
                <div class="info-item"><span class="label">Cidade:</span><span class="valor">${anuncio.cidade} - ${anuncio.estado}</span></div>
                <div class="info-item"><span class="label">Data do anúncio:</span><span class="valor">${dataFormatada}</span></div>
            `;

            document.getElementById('breadcrumb-titulo').textContent = `${anuncio.marca} ${anuncio.modelo}`;

            const fotoPrincipal = document.getElementById('foto-principal');
            const miniaturasDiv = document.getElementById('miniaturas');
            
            if (anuncio.fotos && anuncio.fotos.length > 0) {
                ImageUtils.setSrc(fotoPrincipal, `../uploads/${anuncio.fotos[0].nome_arq_foto}`, 'img/error.png');
                
                if (anuncio.fotos.length > 1) {
                    miniaturasDiv.innerHTML = anuncio.fotos.map((foto, idx) =>
                        `<img src="../uploads/${foto.nome_arq_foto}" 
                             alt="Foto ${idx + 1}" 
                             class="miniatura${idx === 0 ? ' ativa' : ''}" 
                             data-idx="${idx}"
                             id="miniatura-${idx}">`
                    ).join('');

                    anuncio.fotos.forEach((foto, idx) => {
                        const miniatura = document.getElementById(`miniatura-${idx}`);
                        if (miniatura) {
                            ImageUtils.setFallback(miniatura, 'img/error.png');
                        }
                    });
                } else {
                    miniaturasDiv.innerHTML = '';
                }
            } else {
                ImageUtils.setSrc(fotoPrincipal, 'img/error.png');
                miniaturasDiv.innerHTML = '';
            }

            miniaturasDiv.addEventListener('click', function(e) {
                if (e.target.classList.contains('miniatura')) {
                    const idx = Number(e.target.getAttribute('data-idx'));
                    ImageUtils.setSrc(fotoPrincipal, `../uploads/${anuncio.fotos[idx].nome_arq_foto}`, 'img/error.png');
                    
                    document.querySelectorAll('.miniatura').forEach((img, i) => {
                        img.classList.toggle('ativa', i === idx);
                    });
                }
            });

            document.getElementById('btn-interesse').href = `interesse.php?anuncio_id=${anuncio.id}`;
        })
        .catch(error => {
            console.error('Erro ao carregar anúncio:', error);
            document.getElementById('titulo-anuncio').textContent = 'Erro ao carregar anúncio';
        });
});
