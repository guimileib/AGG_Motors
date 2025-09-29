
const EmailUtils = {
    isValid: function(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email.trim());
    },

    validate: function(emailInput, errorElement, required = true) {
        const email = emailInput.value.trim();
        
        if (required && !email) {
            ValidationUtils.showError(emailInput, errorElement, 'E-mail é obrigatório');
            return false;
        }
        
        if (email && !this.isValid(email)) {
            ValidationUtils.showError(emailInput, errorElement, 'E-mail inválido');
            return false;
        }
        
        ValidationUtils.showSuccess(emailInput, errorElement);
        return true;
    }
};

const PasswordUtils = {
    isValid: function(password) {
        return password && password.length >= 6;
    },

    validate: function(passwordInput, errorElement) {
        const password = passwordInput.value;
        
        if (!password) {
            ValidationUtils.showError(passwordInput, errorElement, 'Senha é obrigatória');
            return false;
        }
        
        if (!this.isValid(password)) {
            ValidationUtils.showError(passwordInput, errorElement, 'Senha deve ter pelo menos 6 caracteres');
            return false;
        }
        
        ValidationUtils.showSuccess(passwordInput, errorElement);
        return true;
    }
};

const NameUtils = {
    isValid: function(name) {
        const nameRegex = /^[A-Za-zÀ-ÿ\s]{2,}$/;
        return nameRegex.test(name.trim());
    },

    validate: function(nameInput, errorElement) {
        const name = nameInput.value.trim();
        
        if (!name) {
            ValidationUtils.showError(nameInput, errorElement, 'Nome é obrigatório');
            return false;
        }
        
        if (!this.isValid(name)) {
            ValidationUtils.showError(nameInput, errorElement, 'Nome deve ter pelo menos 2 caracteres e conter apenas letras');
            return false;
        }
        
        ValidationUtils.showSuccess(nameInput, errorElement);
        return true;
    }
};

const PhoneUtils = {
    removeFormat: function(phone) {
        return phone.replace(/\D/g, '');
    },

    format: function(phone) {
        const digits = this.removeFormat(phone);
        
        if (digits.length === 10) {
            return digits.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
        } else if (digits.length === 11) {
            return digits.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
        }
        
        return phone;
    },

    isValid: function(phone) {
        const digits = this.removeFormat(phone);
        return digits.length === 10 || digits.length === 11;
    },

    validate: function(phoneInput, errorElement) {
        const phone = phoneInput.value.trim();
        
        if (!phone) {
            ValidationUtils.showError(phoneInput, errorElement, 'Telefone é obrigatório');
            return false;
        }
        
        if (!this.isValid(phone)) {
            ValidationUtils.showError(phoneInput, errorElement, 'Telefone deve ter 10 ou 11 dígitos');
            return false;
        }
        
        ValidationUtils.showSuccess(phoneInput, errorElement);
        return true;
    }
};

const ValidationUtils = {
    showError: function(input, errorElement, message) {
        input.classList.add('invalid');
        input.classList.remove('valid');
        if (errorElement) {
            errorElement.textContent = message;
        }
    },

    showSuccess: function(input, errorElement) {
        input.classList.add('valid');
        input.classList.remove('invalid');
        if (errorElement) {
            errorElement.textContent = '';
        }
    },

    clear: function(input, errorElement) {
        input.classList.remove('valid', 'invalid');
        if (errorElement) {
            errorElement.textContent = '';
        }
    }
};

const ImageUtils = {
    setFallback: function(imgElement, fallbackSrc = 'img/error.png') {
        imgElement.onerror = function() {
            this.src = fallbackSrc;
            this.onerror = null;
        };
    },

    setSrc: function(imgElement, src, fallbackSrc = 'img/error.png') {
        this.setFallback(imgElement, fallbackSrc);
        imgElement.src = src;
    }
};

const FormUtils = {
    disableSubmit: function(button, loadingText = 'Processando...') {
        if (button) {
            button.disabled = true;
            button.dataset.originalText = button.textContent;
            button.textContent = loadingText;
        }
    },

    enableSubmit: function(button) {
        if (button) {
            button.disabled = false;
            button.textContent = button.dataset.originalText || button.textContent;
        }
    }
};

const CommonUtils = {
    formatarData: function(dataString) {
        if (!dataString) return '';
        
        const data = new Date(dataString);
        if (isNaN(data.getTime())) return dataString;
        
        const agora = new Date();
        const diferenca = agora - data;
        const minutos = Math.floor(diferenca / (1000 * 60));
        const horas = Math.floor(diferenca / (1000 * 60 * 60));
        const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));
        
        if (minutos < 1) return 'Agora mesmo';
        if (minutos < 60) return `${minutos} min atrás`;
        if (horas < 24) return `${horas}h atrás`;
        if (dias < 7) return `${dias} dias atrás`;
        
        return data.toLocaleDateString('pt-BR');
    },

    formatarPreco: function(valor) {
        if (!valor || isNaN(valor)) return 'Preço sob consulta';
        
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(parseFloat(valor));
    },

    mostrarLoading: function(show, elementId = 'loading') {
        const elemento = typeof elementId === 'string' 
            ? document.getElementById(elementId) 
            : elementId;
            
        if (!elemento) return;
        
        if (show) {
            elemento.innerHTML = `
                <div class="loading-container">
                    <div class="loading-spinner"></div>
                    <p>Carregando...</p>
                </div>
            `;
            elemento.style.display = 'block';
        } else {
            elemento.style.display = 'none';
        }
    },

    mostrarErro: function(mensagem, elementId = 'error-container') {
        const elemento = typeof elementId === 'string' 
            ? document.getElementById(elementId) 
            : elementId;
            
        if (!elemento) {
            console.error('Erro:', mensagem);
            return;
        }
        
        elemento.innerHTML = `
            <div class="erro-container">
                <div class="erro-icon">⚠️</div>
                <p class="erro-mensagem">${mensagem}</p>
                <button onclick="location.reload()" class="btn-retry">Tentar novamente</button>
            </div>
        `;
        elemento.style.display = 'block';
    },

    mostrarSucesso: function(mensagem, elementId = 'success-container', autoHide = 3000) {
        const elemento = typeof elementId === 'string' 
            ? document.getElementById(elementId) 
            : elementId;
            
        if (!elemento) return;
        
        elemento.innerHTML = `
            <div class="sucesso-container">
                <div class="sucesso-icon">✅</div>
                <p class="sucesso-mensagem">${mensagem}</p>
            </div>
        `;
        elemento.style.display = 'block';
        
        if (autoHide > 0) {
            setTimeout(() => {
                elemento.style.display = 'none';
            }, autoHide);
        }
    },

    obterParametroURL: function(nome) {
        const params = new URLSearchParams(window.location.search);
        return params.get(nome);
    },

    calcularTempoDecorrido: function(dataHora) {
        return this.formatarData(dataHora);
    },

    log: function(mensagem, tipo = 'info') {
        const timestamp = new Date().toLocaleTimeString();
        const prefix = `[${timestamp}] ${tipo.toUpperCase()}:`;
        
        switch(tipo) {
            case 'error':
                console.error(prefix, mensagem);
                break;
            case 'warn':
                console.warn(prefix, mensagem);
                break;
            default:
                console.log(prefix, mensagem);
        }
    }
};
