# AGG Motors 🚗

Sistema web para compra e venda de veículos desenvolvido em PHP, JavaScript e MySQL.

## 👥 Equipe de Desenvolvimento

- **Gustavo Henrique Barbosa Rocha**
- **Guilherme Mileib da Mata e Silva**

## 📋 Sobre o Projeto

AGG Motors é uma plataforma web que conecta compradores e vendedores de veículos, oferecendo um ambiente seguro e intuitivo para anúncios automotivos. O sistema permite que usuários cadastrem veículos para venda e demonstrem interesse em veículos disponíveis.

## 🚀 Funcionalidades

### Para Compradores
- 🔍 **Busca e Filtros**: Pesquisa por marca, modelo e cidade
- 📱 **Visualização Detalhada**: Informações completas dos veículos com galeria de fotos
- 💬 **Demonstração de Interesse**: Sistema de contato direto com vendedores
- 🌐 **Navegação Responsiva**: Interface adaptada para diferentes dispositivos

### Para Vendedores
- 📝 **Cadastro de Anúncios**: Criação de anúncios com múltiplas fotos
- 📊 **Dashboard**: Área do vendedor para gerenciar anúncios
- 📋 **Gestão de Interesses**: Visualização e gerenciamento de interessados
- ✏️ **Edição de Anúncios**: Atualização de informações dos veículos

### Sistema de Usuários
- 🔐 **Autenticação Segura**: Sistema de login e cadastro
- 👤 **Perfil de Usuário**: Gestão de informações pessoais
- 🔒 **Controle de Acesso**: Áreas restritas para usuários logados

## 🛠️ Tecnologias Utilizadas

### Backend
- **PHP 8+**: Linguagem principal do servidor
- **MySQL**: Banco de dados relacional
- **PDO**: Interface de acesso ao banco de dados
- **Sessions**: Gerenciamento de sessões de usuário

### Frontend
- **HTML5**: Estrutura das páginas
- **CSS3**: Estilização e layout responsivo
- **JavaScript (ES6+)**: Interatividade e validações
- **AJAX**: Comunicação assíncrona com o servidor

### Arquitetura
- **MVC Pattern**: Separação entre Models, Views e Controllers
- **API REST**: Endpoints para comunicação frontend/backend
- **Upload de Arquivos**: Sistema de upload de imagens

## 📁 Estrutura do Projeto

```
├── 📄 index.php                     # Página principal
├── 📄 login.html                    # Página de login
├── 📄 cadastro.html                 # Página de cadastro
├── 📄 pagina-anuncio.php           # Criação de anúncios
├── 📄 pagina-detalhada-ad.php      # Detalhes do anúncio
├── 📄 pagina-list-ad.php           # Lista de anúncios do usuário
├── 📄 pagina-list-int.php          # Lista de interesses
├── 📄 pagina-principal-interna.php  # Dashboard do usuário
├── 📄 tabelas.sql                   # Script de criação do banco
├── 📁 css/
│   └── 🎨 global.css               # Estilos globais
├── 📁 img/                         # Imagens e recursos visuais
├── 📁 js/
│   ├── ⚙️ config.js                # Configurações globais
│   ├── 🔧 app-core.js              # Funções principais
│   ├── ✅ validation-utils.js       # Utilitários de validação
│   └── 📱 [pagina].js              # Scripts específicos por página
├── 📁 php/
│   ├── 🌐 interesse-api.php        # API de interesses
│   ├── 📁 config/
│   │   ├── 🔗 conexao.php          # Configuração do banco
│   │   └── 📤 upload-config.php     # Configuração de uploads
│   ├── 📁 controller/
│   │   ├── 🔒 PrivateController.php # Controller para áreas privadas
│   │   └── 🌐 PublicController.php  # Controller para áreas públicas
│   └── 📁 models/
│       ├── 🚗 Anuncio.php          # Model de anúncios
│       ├── 📸 Foto.php             # Model de fotos
│       ├── 💬 Interesse.php        # Model de interesses
│       └── 👤 Usuario.php          # Model de usuários
└── 📁 uploads/                     # Diretório de arquivos enviados
```

## 💾 Banco de Dados

### Tabelas Principais

- **usuarios**: Dados dos usuários cadastrados
- **anuncios**: Informações dos veículos anunciados
- **fotos**: Galeria de imagens dos anúncios
- **interesses**: Demonstrações de interesse dos compradores

### Relacionamentos
- Um usuário pode ter múltiplos anúncios (1:N)
- Um anúncio pode ter múltiplas fotos (1:N)
- Um anúncio pode receber múltiplos interesses (1:N)

## ⚙️ Instalação e Configuração

### Pré-requisitos
- **PHP 8.0+**
- **MySQL 5.7+**
- **Servidor Web** (Apache/Nginx)
- **Extensões PHP**: PDO, PDO_MySQL, GD (para upload de imagens)

### Passos de Instalação

1. **Clone o repositório**
   ```bash
   git clone https://github.com/guimileib/AGG_Motors.git
   cd AGG_Motors
   ```

2. **Configure o banco de dados**
   ```sql
   # Execute o script SQL para criar as tabelas
   mysql -u seu_usuario -p sua_base_dados < tabelas.sql
   ```

3. **Configure a conexão com o banco**
   ```php
   # Edite php/config/conexao.php com suas credenciais
   $host = 'localhost';
   $dbname = 'aggmotors';
   $username = 'seu_usuario';
   $password = 'sua_senha';
   ```

4. **Configure permissões da pasta uploads**
   ```bash
   chmod 755 uploads/
   ```

5. **Inicie o servidor**
   ```bash
   # Para desenvolvimento
   php -S localhost:8000
   ```

## 🔧 Configuração

### Variáveis de Ambiente
Edite os arquivos de configuração conforme necessário:

- `php/config/conexao.php`: Configurações do banco de dados
- `php/config/upload-config.php`: Configurações de upload de arquivos
- `js/config.js`: Configurações do frontend

### Upload de Imagens
- Formatos suportados: JPG, JPEG, PNG, GIF
- Tamanho máximo: 5MB por imagem
- Múltiplas imagens por anúncio

## 🎯 Como Usar

### Para Compradores
1. Acesse a página principal
2. Use os filtros para buscar veículos
3. Clique em um anúncio para ver detalhes
4. Demonstre interesse preenchendo o formulário de contato

### Para Vendedores
1. Crie uma conta ou faça login
2. Acesse "Vender" no menu
3. Preencha as informações do veículo
4. Adicione fotos
5. Publique o anúncio
6. Gerencie interesses através da área do vendedor

## 🔒 Segurança

- **Validação de Dados**: Validação tanto no frontend quanto no backend
- **Proteção CSRF**: Implementação de tokens de segurança
- **Sanitização**: Limpeza de dados de entrada
- **Controle de Acesso**: Verificação de permissões por sessão
- **Upload Seguro**: Validação de tipos e tamanhos de arquivo

## 🤝 Contribuição

Contribuições são bem-vindas! Para contribuir:

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📞 Contato

**Gustavo Henrique Barbosa Rocha** & **Guilherme Mileib da Mata e Silva**

- 📧 Email: guilhermemileib@gmail.com
- 🔗 GitHub: [guimileib](https://github.com/guimileib)

## 📸 Screenshots

*Em breve: Adicionar capturas de tela da aplicação*

---

⭐ **Se este projeto foi útil para você, considere dar uma estrela!**

*Desenvolvido com ❤️ como projeto acadêmico*