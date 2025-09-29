document.addEventListener('DOMContentLoaded', function() {
    const params = new URLSearchParams(window.location.search);
    const anuncio_id = params.get('anuncio_id');

    const mensagemTextarea = document.getElementById('mensagem');
    const counter = document.getElementById('mensagem-counter');
    
    mensagemTextarea.addEventListener('input', function() {
        const length = this.value.length;
        counter.textContent = `${length}/500 caracteres`;
        
        if (length > 500) {
            counter.style.color = 'red';
        } else if (length > 450) {
            counter.style.color = 'orange';
        } else {
            counter.style.color = '';
        }
    });

    const telefoneInput = document.getElementById('telefone');
    telefoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        
        if (value.length >= 11) {
            value = value.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
        } else if (value.length >= 7) {
            value = value.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
        } else if (value.length >= 3) {
            value = value.replace(/(\d{2})(\d{0,5})/, '($1) $2');
        } else if (value.length >= 1) {
            value = value.replace(/(\d{0,2})/, '($1');
        }
        
        e.target.value = value;
    });

    if (!anuncio_id) {
        mostrarMensagemErro('ID do anúncio não informado na URL.');
        return;
    }

    fetch(`php/controller/PrivateController.php?acao=get_anuncio&id=${encodeURIComponent(anuncio_id)}`)
        .then(resp => resp.json())
        .then(anuncio => {
            if (anuncio && !anuncio.erro) {
                document.getElementById('titulo-anuncio').textContent =
                    `${anuncio.marca} ${anuncio.modelo} - ${anuncio.ano}`;
            } else {
                document.getElementById('titulo-anuncio').textContent = 'Anúncio não encontrado';
                mostrarMensagemErro('Anúncio não encontrado. Verifique se o link está correto.');
            }
        })
        .catch(error => {
            console.error('Erro ao carregar anúncio:', error);
            document.getElementById('titulo-anuncio').textContent = 'Erro ao carregar';
        });

    document.querySelector('.form-box').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const nome = document.getElementById('nome').value.trim();
        const telefone = document.getElementById('telefone').value.trim();
        const mensagem = document.getElementById('mensagem').value.trim();

        if (!nome || nome.length < 2) {
            mostrarMensagemErro('Nome deve ter pelo menos 2 caracteres.');
            return;
        }
        
        if (!telefone) {
            mostrarMensagemErro('Telefone é obrigatório.');
            return;
        }
        
        if (!mensagem || mensagem.length < 10) {
            mostrarMensagemErro('Mensagem deve ter pelo menos 10 caracteres.');
            return;
        }
        
        if (!anuncio_id) {
            mostrarMensagemErro('ID do anúncio não encontrado.');
            return;
        }

        const submitBtn = document.querySelector('.form-button');
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Enviando...';

        const formData = new FormData();
        formData.append('anuncio_id', anuncio_id);
        formData.append('nome', nome);
        formData.append('telefone', telefone);
        formData.append('mensagem', mensagem);

        fetch('php/controller/PublicController.php?acao=registrar_interesse', {
            method: 'POST',
            body: formData
        })
        .then(resp => resp.json())
        .then(res => {
            if (res.success) {
                mostrarMensagemSucesso();
            } else {
                mostrarMensagemErro(res.message || 'Erro ao enviar mensagem.');
            }
        })
        .catch(error => {
            console.error('Erro na requisição:', error);
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        });
    });

    function mostrarMensagemSucesso() {
        const container = document.querySelector('.form-container');
        container.innerHTML = `
            <div class="mensagem-sucesso">
                <h2>Mensagem enviada com sucesso!</h2>
                <p>Em instantes você será redirecionado para a página inicial.</p>
            </div>
        `;
        setTimeout(() => {
            window.location.href = 'index.php';
        }, 2500);
    }

    function mostrarMensagemErro(msg) {
        const container = document.querySelector('.form-container');
        container.innerHTML = `
            <div class="mensagem-erro">
                <h2>Erro</h2>
                <p>${msg}</p>
                <a href="index.php" class="form-button">Voltar para a Home</a>
            </div>
        `;
    }
});
