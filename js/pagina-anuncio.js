document.addEventListener('DOMContentLoaded', function() {
    const uploadArea = document.getElementById('uploadArea');
    const fileInput = document.getElementById('fotos');
    const previewContainer = document.getElementById('previewContainer');
    const form = document.getElementById('form-anuncio');
    
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.classList.add('dragover');
    });
    
    uploadArea.addEventListener('dragleave', () => {
        uploadArea.classList.remove('dragover');
    });
    
    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.classList.remove('dragover');
        if (e.dataTransfer.files.length) {
            const existingFiles = Array.from(fileInput.files || []);
            const newFiles = Array.from(e.dataTransfer.files);
            const combinedFiles = combineUniqueFiles(existingFiles, newFiles);
            
            const dt = new DataTransfer();
            combinedFiles.forEach(file => dt.items.add(file));
            fileInput.files = dt.files;
            
            handleFiles(fileInput.files);
        }
    });
    
    fileInput.addEventListener('change', () => {
        if (fileInput.files.length) {
            handleFiles(fileInput.files);
        }
    });
    
    function combineUniqueFiles(existingFiles, newFiles) {
        const combined = [...existingFiles];
        const existingNames = new Set(existingFiles.map(f => f.name));
        
        newFiles.forEach(file => {
            if (!existingNames.has(file.name)) {
                combined.push(file);
                existingNames.add(file.name);
            }
        });
        
        return combined;
    }
    
    function handleFiles(files) {
        previewContainer.innerHTML = '';
        
        if (files.length < 3) {
            alert('Por favor, selecione pelo menos 3 fotos.');
            fileInput.value = '';
            return;
        }
        
        if (files.length > 10) {
            alert('Máximo de 10 fotos permitidas.');
            fileInput.value = '';
            return;
        }
        
        const uniqueFiles = [];
        const fileNames = new Set();
        
        Array.from(files).forEach(file => {
            if (!file.type.match('image.*')) {
                console.warn(`Arquivo ${file.name} não é uma imagem válida`);
                return;
            }
            
            if (!fileNames.has(file.name)) {
                fileNames.add(file.name);
                uniqueFiles.push(file);
            }
        });
        
        uniqueFiles.forEach((file, index) => {
            const reader = new FileReader();
            
            reader.onload = function(e) {
                const previewItem = document.createElement('div');
                previewItem.className = 'preview-item';
                previewItem.setAttribute('data-file-name', file.name);
                
                previewItem.innerHTML = `
                    <img src="${e.target.result}" alt="Preview ${index + 1}">
                    <button class="remove-btn" data-name="${file.name}" type="button">×</button>
                    <span class="file-info">${file.name}</span>
                `;
                
                previewContainer.appendChild(previewItem);
                
                previewItem.querySelector('.remove-btn').addEventListener('click', function(e) {
                    e.preventDefault();
                    e.stopPropagation();
                    previewItem.remove();
                    removeFileFromInput(file.name);
                    
                    const remainingPreviews = previewContainer.querySelectorAll('.preview-item');
                    if (remainingPreviews.length < 3) {
                        console.warn('Menos de 3 fotos selecionadas');
                    }
                });
            };
            
            reader.onerror = function() {
                console.error(`Erro ao ler arquivo: ${file.name}`);
            };
            
            reader.readAsDataURL(file);
        });
    }
    
    function removeFileFromInput(fileName) {
        const dt = new DataTransfer();
        const files = fileInput.files;
        
        for (let i = 0; i < files.length; i++) {
            if (files[i].name !== fileName) {
                dt.items.add(files[i]);
            }
        }
        
        fileInput.files = dt.files;
        
        console.log(`Arquivo removido: ${fileName}. Restam ${fileInput.files.length} arquivos.`);
    }
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (!fileInput.files || fileInput.files.length < 3) {
            alert('Por favor, adicione pelo menos 3 fotos do veículo.');
            return;
        }
        
        if (fileInput.files.length > 10) {
            alert('Máximo de 10 fotos permitidas.');
            return;
        }
        
        const fileNames = new Set();
        const files = Array.from(fileInput.files);
        let hasDuplicates = false;
        
        files.forEach(file => {
            if (fileNames.has(file.name)) {
                hasDuplicates = true;
            }
            fileNames.add(file.name);
        });
        
        if (hasDuplicates) {
            alert('Foram detectados arquivos duplicados. Por favor, remova-os antes de continuar.');
            return;
        }
        
        const invalidFiles = files.filter(file => !file.type.match('image.*'));
        if (invalidFiles.length > 0) {
            alert(`Os seguintes arquivos não são imagens válidas: ${invalidFiles.map(f => f.name).join(', ')}`);
            return;
        }
        
        const submitBtn = form.querySelector('.submit-btn');
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Publicando...';
        
        const formData = new FormData(form);
        
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 60000);
        
        fetch('php/controller/PrivateController.php?acao=criar_anuncio', {
            method: 'POST',
            body: formData,
            signal: controller.signal,
            headers: {
            }
        })
        .then(response => {
            clearTimeout(timeoutId);
            
            console.log('Response status:', response.status);
            console.log('Response headers:', [...response.headers.entries()]);
            
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }
            
            const contentType = response.headers.get('content-type');
            if (!contentType || !contentType.includes('application/json')) {
                throw new Error('Resposta não é JSON válido');
            }
            
            return response.text().then(text => {
                console.log('Response text:', text);
                try {
                    return JSON.parse(text);
                } catch (jsonError) {
                    console.error('JSON parse error:', jsonError);
                    console.error('Response text:', text);
                    throw new Error('Resposta inválida do servidor');
                }
            });
        })
        .then(data => {
            console.log('Data received:', data);
            
            if (data.success) {
                showSuccessModal(data.message, data.id);
                form.reset();
                previewContainer.innerHTML = '';
                
                if (data.warnings && data.warnings.length > 0) {
                    setTimeout(() => {
                        alert('Avisos: ' + data.warnings.join('\n'));
                    }, 1000);
                }
            } else {
                const errorMessage = data.message || data.erro || 'Erro desconhecido';
                alert('Erro: ' + errorMessage);
                console.error('Server error:', data);
            }
        })
        .catch(error => {
            clearTimeout(timeoutId);
            console.error('Erro completo:', error);
            
            let errorMessage = 'Erro ao criar anúncio. ';
            
            if (error.name === 'AbortError') {
                errorMessage += 'Timeout - operação demorou muito. Tente novamente.';
            } else if (error.message.includes('Failed to fetch')) {
                errorMessage += 'Problema de conexão. Verifique sua internet e tente novamente.';
            } else if (error.message.includes('ERR_EMPTY_RESPONSE')) {
                errorMessage += 'Servidor não respondeu. Tente novamente em alguns momentos.';
            } else {
                errorMessage += error.message;
            }
            
            alert(errorMessage);
        })
        .finally(() => {
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        });
    });
    
    function showSuccessModal(message, anuncioId) {
        const modal = document.createElement('div');
        modal.className = 'success-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="success-icon">✅</div>
                <h2>Anúncio Criado com Sucesso!</h2>
                <p>${message}</p>
                <div class="modal-actions">
                    <button class="btn-primary" onclick="window.location.href='pagina-list-ad.php'">Ver Meus Anúncios</button>
                    <button class="btn-secondary" onclick="window.location.href='pagina-anuncio.php'">Criar Novo Anúncio</button>
                    <button class="btn-secondary" onclick="window.location.href='index.php'">Ir para Início</button>
                </div>
            </div>
            <div class="modal-overlay" onclick="this.parentElement.remove()"></div>
        `;
        
        const style = document.createElement('style');
        style.textContent = `
            .success-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 10000;
            }
            .modal-overlay {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.5);
                backdrop-filter: blur(5px);
            }
            .modal-content {
                background: white;
                padding: 2rem;
                border-radius: 12px;
                text-align: center;
                box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
                max-width: 400px;
                position: relative;
                z-index: 10001;
                animation: modalSlideIn 0.3s ease-out;
            }
            @keyframes modalSlideIn {
                from { transform: translateY(-50px); opacity: 0; }
                to { transform: translateY(0); opacity: 1; }
            }
            .success-icon {
                font-size: 3rem;
                margin-bottom: 1rem;
            }
            .modal-content h2 {
                color: #2c5530;
                margin-bottom: 1rem;
            }
            .modal-content p {
                margin-bottom: 2rem;
                color: #666;
            }
            .modal-actions {
                display: flex;
                flex-direction: column;
                gap: 0.5rem;
            }
            .modal-actions button {
                padding: 0.75rem 1.5rem;
                border: none;
                border-radius: 6px;
                cursor: pointer;
                font-weight: 500;
                transition: all 0.2s;
            }
            .btn-primary {
                background: #2c5530;
                color: white;
            }
            .btn-primary:hover {
                background: #11b922ff;
                transform: translateY(-1px);
            }
            .btn-secondary {
                background: #f0f0f0;
                color: #333;
            }
            .btn-secondary:hover {
                background: #e0e0e0;
                transform: translateY(-1px);
            }
        `;
        
        document.head.appendChild(style);
        document.body.appendChild(modal);
        
        setTimeout(() => {
            if (modal.parentElement) {
                modal.remove();
            }
        }, 30000);
    }
    
    document.querySelector('.cancel-btn').addEventListener('click', function() {
        if (confirm('Deseja cancelar a criação do anúncio? Todos os dados serão perdidos.')) {
            window.location.href = 'pagina-principal-interna.php';
        }
    });
});
