CREATE DATABASE guia_hoteis CHARACTER SET utf8mb4;
USE guia_hoteis;

CREATE TABLE regioes (
  id        INT AUTO_INCREMENT PRIMARY KEY,
  nome      VARCHAR(100) NOT NULL,
  descricao TEXT,
  cidade    VARCHAR(100)
);

CREATE TABLE hoteis (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  regiao_id       INT NOT NULL,
  nome            VARCHAR(150) NOT NULL,
  descricao       TEXT,
  endereco        VARCHAR(255),
  telefone        VARCHAR(30),
  email           VARCHAR(100),
  estrelas        TINYINT DEFAULT 3,
  preco_noite     DECIMAL(10,2),
  foto_principal  VARCHAR(500),
  foto_url_2      VARCHAR(500),
  foto_url_3      VARCHAR(500),
  wifi_gratuito   BOOLEAN DEFAULT FALSE,
  estacionamento  BOOLEAN DEFAULT FALSE,
  lavandaria      BOOLEAN DEFAULT FALSE,
  servico_quarto  BOOLEAN DEFAULT FALSE,
  ativo           BOOLEAN DEFAULT TRUE,
  criado_em       TIMESTAMP DEFAULT NOW(),
  FOREIGN KEY (regiao_id) REFERENCES regioes(id)
);

CREATE TABLE quartos (
  id             INT AUTO_INCREMENT PRIMARY KEY,
  hotel_id       INT NOT NULL,
  nome           VARCHAR(100) NOT NULL,
  descricao      TEXT,
  preco          DECIMAL(10,2),
  numero_pessoas TINYINT DEFAULT 2,
  foto_url       VARCHAR(500),
 foto_url_2 VARCHAR(500),
foto_url_3 VARCHAR(500),
foto_url_4 VARCHAR(500),
  FOREIGN KEY (hotel_id) REFERENCES hoteis(id)
);

CREATE TABLE avaliacoes (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  hotel_id   INT NOT NULL,
  nome       VARCHAR(100) NOT NULL,
  nota       TINYINT NOT NULL,
  comentario TEXT,
  aprovado   BOOLEAN DEFAULT FALSE,
  criado_em  TIMESTAMP DEFAULT NOW(),
  FOREIGN KEY (hotel_id) REFERENCES hoteis(id)
);

CREATE TABLE restaurante (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  hotel_id      INT NOT NULL,
  nome          VARCHAR(150),
  descricao     TEXT,
  hora_abertura TIME,
  hora_fecho    TIME,
  foto_url_1    VARCHAR(500),
  foto_url_2    VARCHAR(500),
  foto_url_3    VARCHAR(500),
  foto_prato_1  VARCHAR(500),
  foto_prato_2  VARCHAR(500),
  foto_prato_3  VARCHAR(500),
  FOREIGN KEY (hotel_id) REFERENCES hoteis(id)
);

CREATE TABLE bar (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  hotel_id      INT NOT NULL,
  nome          VARCHAR(150),
  descricao     TEXT,
  hora_abertura TIME,
  hora_fecho    TIME,
  foto_url_1    VARCHAR(500),
  foto_url_2    VARCHAR(500),
  foto_url_3    VARCHAR(500),
  foto_bebida_1 VARCHAR(500),
  foto_bebida_2 VARCHAR(500),
  foto_bebida_3 VARCHAR(500),
  FOREIGN KEY (hotel_id) REFERENCES hoteis(id)
);

CREATE TABLE piscina (
  id        INT AUTO_INCREMENT PRIMARY KEY,
  hotel_id  INT NOT NULL,
  descricao TEXT,
  foto_url_1 VARCHAR(500),
  foto_url_2 VARCHAR(500),
  foto_url_3 VARCHAR(500),
  FOREIGN KEY (hotel_id) REFERENCES hoteis(id)
);

CREATE TABLE ginasio (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  hotel_id   INT NOT NULL,
  descricao  TEXT,
  foto_url_1 VARCHAR(500),
  foto_url_2 VARCHAR(500),
  foto_url_3 VARCHAR(500),
  FOREIGN KEY (hotel_id) REFERENCES hoteis(id)
);

CREATE TABLE spa (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  hotel_id   INT NOT NULL,
  descricao  TEXT,
  foto_url_1 VARCHAR(500),
  foto_url_2 VARCHAR(500),
  foto_url_3 VARCHAR(500),
  FOREIGN KEY (hotel_id) REFERENCES hoteis(id)
);

CREATE TABLE sala_conferencias (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  hotel_id   INT NOT NULL,
  nome       VARCHAR(150),
  descricao  TEXT,
  lotacao    INT,
  foto_url_1 VARCHAR(500),
  foto_url_2 VARCHAR(500),
  foto_url_3 VARCHAR(500),
  FOREIGN KEY (hotel_id) REFERENCES hoteis(id)
);

CREATE TABLE admin (
  id       INT AUTO_INCREMENT PRIMARY KEY,
  email    VARCHAR(100) NOT NULL,
  password VARCHAR(255) NOT NULL
);

INSERT INTO admin (email, password)
VALUES ('admin@hotel.com', '$2b$10$YmFkbWluMTIzYWRtaW4xMuPGxnO5Y8K9vL2mN3qR7sT1wX4zB6cD8e');