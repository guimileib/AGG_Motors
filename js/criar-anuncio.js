document.getElementById('form-anuncio').addEventListener('submit', async function(e) {
    e.preventDefault();

    const form = e.target;
    const formData = new FormData(form);

    const response = await fetch(form.action, {
        method: 'POST',
        body: formData
    });

    const result = await response.json();

    if (result.sucesso) {
        window.location.href = 'pagina-list-ad.php';
    } else {
        alert(result.erro || 'Erro ao criar anúncio.');
    }
});
