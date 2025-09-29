const FormValidationSystem = {
    init: function() {
        const currentPage = this.detectPage();
        
        switch(currentPage) {
            case 'login':
                this.initLogin();
                break;
            case 'cadastro':
                this.initCadastro();
                break;
            case 'interesse':
                console.log('Página de interesse detectada - usando APENAS interesse.js para evitar duplicação');
                break;
            case 'anuncio':
                this.initAnuncio();
                break;
        }
        
        LogoutHandler.init();
    },

    detectPage: function() {
        if (document.getElementById('form-login')) return 'login';
        if (document.getElementById('form-cadastro')) return 'cadastro';
        if (document.getElementById('form-interesse')) return 'interesse';
        if (document.getElementById('form-anuncio')) return 'anuncio';
        return null;
    },

    initLogin: function() {
        const form = document.getElementById('form-login');
        if (!form) return;
        
        const emailInput = document.getElementById('email');
        const senhaInput = document.getElementById('senha');
        const emailError = document.getElementById('email-error');
        const senhaError = document.getElementById('senha-error');
        const submitBtn = form.querySelector('.form-button');

        if (emailInput && emailError) {
            emailInput.addEventListener('blur', () => EmailUtils.validate(emailInput, emailError));
        }
        if (senhaInput && senhaError) {
            senhaInput.addEventListener('blur', () => PasswordUtils.validate(senhaInput, senhaError));
        }

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const isValid = (emailInput ? EmailUtils.validate(emailInput, emailError) : true) && 
                           (senhaInput ? PasswordUtils.validate(senhaInput, senhaError) : true);
            
            if (isValid) {
                FormUtils.disableSubmit(submitBtn, 'Entrando...');
                
                const formData = new FormData();
                formData.append('email', emailInput.value);
                formData.append('senha', senhaInput.value);
                
                fetch('php/controller/PublicController.php?acao=login', {
                    method: 'POST',
                    body: formData
                })
                .then(response => {
                    if (!response.ok) {
                        throw new Error('Server error: ' + response.status);
                    }
                    return response.text();
                })
                .then(text => {
                    let data;
                    try {
                        data = JSON.parse(text);
                    } catch (e) {
                        console.error('Response text:', text);
                        throw new Error('Invalid JSON response');
                    }
                    
                    let msg = document.querySelector('.mensagem-erro');
                    if (!msg) {
                        msg = document.createElement('div');
                        msg.className = 'mensagem-erro';
                        form.prepend(msg);
                    }
                    
                    if (data.sucesso) {
                        msg.style.color = '#7FFF00';
                        msg.textContent = 'Login realizado com sucesso! Redirecionando...';
                        setTimeout(() => {
                            window.location.href = 'pagina-principal-interna.php';
                        }, 1200);
                    } else {
                        msg.style.color = '#ff4d4d';
                        msg.textContent = data.erro || 'Erro ao fazer login.';
                        if (senhaInput) senhaInput.value = '';
                    }
                })
                .catch(error => {
                    console.error('Error:', error);
                    let msg = document.querySelector('.mensagem-erro');
                    if (!msg) {
                        msg = document.createElement('div');
                        msg.className = 'mensagem-erro';
                        form.prepend(msg);
                    }
                    msg.style.color = '#ff4d4d';
                    msg.textContent = 'Erro de conexão com o servidor.';
                })
                .finally(() => {
                    FormUtils.enableSubmit(submitBtn);
                });
            }
        });
    },

    initCadastro: function() {
        const form = document.getElementById('form-cadastro');
        if (!form) return;
        
        const submitBtn = form.querySelector('.form-button');
        
        const nomeInput = document.getElementById('nome');
        const cpfInput = document.getElementById('cpf');
        const emailInput = document.getElementById('email');
        const senhaInput = document.getElementById('senha');
        const telefoneInput = document.getElementById('telefone');
        
        const nomeError = document.getElementById('nome-error');
        const cpfError = document.getElementById('cpf-error');
        const emailError = document.getElementById('email-error');
        const senhaError = document.getElementById('senha-error');
        const telefoneError = document.getElementById('telefone-error');

        if (cpfInput) {
            cpfInput.addEventListener('input', () => {
                cpfInput.value = cpfInput.value.replace(/\D/g, '').replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
            });
        }
        
        if (telefoneInput) {
            telefoneInput.addEventListener('input', () => {
                telefoneInput.value = PhoneUtils.format(telefoneInput.value);
            });
        }

        if (nomeInput && nomeError) {
            nomeInput.addEventListener('blur', () => NameUtils.validate(nomeInput, nomeError));
        }
        if (cpfInput && cpfError) {
            cpfInput.addEventListener('blur', () => this.validateCPF(cpfInput, cpfError));
        }
        if (emailInput && emailError) {
            emailInput.addEventListener('blur', () => EmailUtils.validate(emailInput, emailError));
        }
        if (senhaInput && senhaError) {
            senhaInput.addEventListener('input', () => this.validateStrongPassword(senhaInput, senhaError));
        }
        if (telefoneInput && telefoneError) {
            telefoneInput.addEventListener('blur', () => PhoneUtils.validate(telefoneInput, telefoneError));
        }

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const isValid = (nomeInput ? NameUtils.validate(nomeInput, nomeError) : true) &&
                           (cpfInput ? this.validateCPF(cpfInput, cpfError) : true) &&
                           (emailInput ? EmailUtils.validate(emailInput, emailError) : true) &&
                           (senhaInput ? this.validateStrongPassword(senhaInput, senhaError) : true) &&
                           (telefoneInput ? PhoneUtils.validate(telefoneInput, telefoneError) : true);
            
            if (isValid) {
                FormUtils.disableSubmit(submitBtn, 'Cadastrando...');
                
                const formData = new FormData();
                formData.append('nome', nomeInput.value);
                formData.append('cpf', cpfInput.value.replace(/\D/g, ''));
                formData.append('email', emailInput.value);
                formData.append('senha', senhaInput.value);
                formData.append('telefone', telefoneInput.value.replace(/\D/g, ''));
                
                fetch('php/controller/PublicController.php?acao=cadastrar_usuario', {
                    method: 'POST',
                    body: formData
                })
                .then(response => response.json())
                .then(data => {
                    if (data.sucesso) {
                        const container = document.querySelector('.form-container');
                        container.innerHTML = `
                            <div class="mensagem-sucesso">
                                <h2>Cadastro realizado com sucesso!</h2>
                                <p>Agora você pode fazer login na sua conta.</p>
                                <a href="login.html" class="form-button">Ir para Login</a>
                            </div>
                        `;
                    } else {
                        let msg = document.querySelector('.mensagem-erro-cadastro');
                        if (!msg) {
                            msg = document.createElement('div');
                            msg.className = 'mensagem-erro-cadastro';
                            form.prepend(msg);
                        }
                        msg.textContent = 'Erro: ' + (data.erro || 'Não foi possível cadastrar.');
                    }
                })
                .catch(error => {
                    console.error('Error:', error);
                })
                .finally(() => {
                    FormUtils.enableSubmit(submitBtn);
                });
            }
        });
    },

    initAnuncio: function() {
        const form = document.getElementById('form-anuncio');
        if (!form) return;

        this.initFileUpload();
        
        const valor = document.getElementById('valor');
        
        if (valor) {
            valor.addEventListener('blur', () => {
                const valorNum = parseFloat(valor.value);
                if (!valorNum || valorNum < 1) {
                    this.showFieldError('valor', 'Valor deve ser maior que R$ 1,00');
                } else {
                    this.clearFieldError('valor');
                }
            });
        }
    },

    initFileUpload: function() {
        const uploadArea = document.getElementById('uploadArea');
        const fotosInput = document.getElementById('fotos');
        const previewContainer = document.getElementById('previewContainer');
        
        if (!uploadArea || !fotosInput) return;

        let selectedFiles = [];

        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            uploadArea.addEventListener(eventName, (e) => {
                e.preventDefault();
                e.stopPropagation();
            });
        });

        ['dragenter', 'dragover'].forEach(eventName => {
            uploadArea.addEventListener(eventName, () => uploadArea.classList.add('drag-over'));
        });

        ['dragleave', 'drop'].forEach(eventName => {
            uploadArea.addEventListener(eventName, () => uploadArea.classList.remove('drag-over'));
        });

        uploadArea.addEventListener('drop', (e) => {
            const files = Array.from(e.dataTransfer.files);
            this.handleFiles(files, selectedFiles, previewContainer);
        });

        fotosInput.addEventListener('change', (e) => {
            const files = Array.from(e.target.files);
            this.handleFiles(files, selectedFiles, previewContainer);
        });
    },

    handleFiles: function(files, selectedFiles, previewContainer) {
        files.forEach(file => {
            if (file.type.startsWith('image/') && selectedFiles.length < 10) {
                selectedFiles.push(file);
                this.createPreview(file, selectedFiles, previewContainer);
            }
        });
    },

    createPreview: function(file, selectedFiles, previewContainer) {
        const reader = new FileReader();
        reader.onload = (e) => {
            const preview = document.createElement('div');
            preview.className = 'preview-item';
            preview.innerHTML = `
                <img src="${e.target.result}" alt="Preview">
                <button type="button" class="remove-btn" onclick="this.parentElement.remove()">×</button>
            `;
            previewContainer.appendChild(preview);
        };
        reader.readAsDataURL(file);
    },

    validateCPF: function(input, errorElement) {
        const cpf = input.value.replace(/\D/g, '');
        if (!this.isValidCPF(cpf)) {
            ValidationUtils.showError(input, errorElement, 'CPF inválido');
            return false;
        }
        ValidationUtils.showSuccess(input, errorElement);
        return true;
    },

    validateStrongPassword: function(input, errorElement) {
        const senha = input.value;
        const requirements = {
            length: senha.length >= 8,
            lowercase: /[a-z]/.test(senha),
            uppercase: /[A-Z]/.test(senha),
            number: /\d/.test(senha)
        };
        
        let message = '';
        if (!requirements.length) message += 'Mínimo 8 caracteres. ';
        if (!requirements.lowercase) message += 'Letra minúscula. ';
        if (!requirements.uppercase) message += 'Letra maiúscula. ';
        if (!requirements.number) message += 'Número. ';
        
        if (message) {
            ValidationUtils.showError(input, errorElement, 'Senha deve ter: ' + message);
            return false;
        }
        ValidationUtils.showSuccess(input, errorElement);
        return true;
    },

    showFieldError: function(fieldName, message) {
        const errorElement = document.getElementById(fieldName + '-error');
        const inputElement = document.getElementById(fieldName);
        if (errorElement) errorElement.textContent = message;
        if (inputElement) inputElement.classList.add('invalid');
    },

    clearFieldError: function(fieldName) {
        const errorElement = document.getElementById(fieldName + '-error');
        const inputElement = document.getElementById(fieldName);
        if (errorElement) errorElement.textContent = '';
        if (inputElement) inputElement.classList.remove('invalid');
    },

    isValidCPF: function(cpf) {
        if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) return false;
        
        let sum = 0;
        for (let i = 0; i < 9; i++) {
            sum += parseInt(cpf.charAt(i)) * (10 - i);
        }
        let remainder = (sum * 10) % 11;
        if (remainder === 10 || remainder === 11) remainder = 0;
        if (remainder !== parseInt(cpf.charAt(9))) return false;
        
        sum = 0;
        for (let i = 0; i < 10; i++) {
            sum += parseInt(cpf.charAt(i)) * (11 - i);
        }
        remainder = (sum * 10) % 11;
        if (remainder === 10 || remainder === 11) remainder = 0;
        return remainder === parseInt(cpf.charAt(10));
    }
};

const LogoutHandler = {
    init: function() {
        const btnLogout = document.getElementById('btn-logout');
        if (btnLogout) {
            btnLogout.addEventListener('click', this.handleLogout);
        }
    },

    handleLogout: function(e) {
        e.preventDefault();
        
        if (confirm('Tem certeza que deseja sair?')) {
            fetch('php/controller/PublicController.php?acao=logout', {
                method: 'POST'
            })
            .then(response => response.json())
            .then(data => {
                if (data.sucesso) {
                    alert('Logout realizado com sucesso!');
                } else {
                    console.warn('Erro no logout:', data.erro);
                }
            })
            .catch(error => {
                console.error('Erro no logout:', error);
            })
            .finally(() => {
                window.location.href = 'index.php';
            });
        }
    }
};

document.addEventListener('DOMContentLoaded', function() {
    FormValidationSystem.init();
});
