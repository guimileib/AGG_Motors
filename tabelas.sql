
-- Tabela de usuários (Anunciante)
CREATE TABLE usuarios (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    cpf VARCHAR(14) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    senha VARCHAR(255) NOT NULL,
    telefone VARCHAR(20) NOT NULL,
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_cpf (cpf)
);

-- Tabela de anúncios
CREATE TABLE anuncios (
    id INT PRIMARY KEY AUTO_INCREMENT,
    usuario_id INT NOT NULL,
    marca VARCHAR(50) NOT NULL,
    modelo VARCHAR(50) NOT NULL,
    ano INT NOT NULL,
    cor VARCHAR(30),
    quilometragem INT DEFAULT 0,
    descricao TEXT,
    valor DECIMAL(10,2) NOT NULL,
    data_hora TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    estado VARCHAR(50),
    cidade VARCHAR(100),
    id_anunciante INT NOT NULL,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
    FOREIGN KEY (id_anunciante) REFERENCES usuarios(id) ON DELETE CASCADE,
    INDEX idx_usuario (usuario_id),
    INDEX idx_anunciante (id_anunciante),
    INDEX idx_marca_modelo (marca, modelo)
);

-- Tabela de fotos dos anúncios
CREATE TABLE fotos (
    id INT PRIMARY KEY AUTO_INCREMENT,
    anuncio_id INT NOT NULL,
    nome_arq_foto VARCHAR(255) NOT NULL,
    FOREIGN KEY (anuncio_id) REFERENCES anuncios(id) ON DELETE CASCADE,
    INDEX idx_anuncio (anuncio_id)
);

-- Tabela de interesses
CREATE TABLE interesses (
    id INT PRIMARY KEY AUTO_INCREMENT,
    anuncio_id INT NOT NULL,
    nome VARCHAR(100) NOT NULL,
    telefone VARCHAR(20) NOT NULL,
    mensagem TEXT,
    data_hora TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (anuncio_id) REFERENCES anuncios(id) ON DELETE CASCADE,
    INDEX idx_anuncio (anuncio_id),
    INDEX idx_data (data_hora)
);