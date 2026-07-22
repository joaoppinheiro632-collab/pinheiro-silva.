CREATE DATABASE PinheiroSilvaDB;
GO

USE PinheiroSilvaDB;
GO

-- 1. Usuarios
CREATE TABLE Usuarios (
    Id INT PRIMARY KEY IDENTITY(1,1),
    Nome VARCHAR(100) NOT NULL,
    Usuario VARCHAR(50) NOT NULL UNIQUE,
    SenhaHash VARCHAR(255) NOT NULL,
    Email VARCHAR(100) NOT NULL,
    Role VARCHAR(20) NOT NULL DEFAULT 'Admin',
    DataCriacao DATETIME DEFAULT GETDATE()
);

-- 2. Clientes
CREATE TABLE Clientes (
    Id INT PRIMARY KEY IDENTITY(1,1),
    Nome VARCHAR(100) NOT NULL,
    CPF VARCHAR(14) NOT NULL UNIQUE,
    Email VARCHAR(100) NOT NULL,
    WhatsApp VARCHAR(20) NOT NULL,
    DataCadastro DATETIME DEFAULT GETDATE()
);

-- 3. Veiculos
CREATE TABLE Veiculos (
    Id INT PRIMARY KEY IDENTITY(1,1),
    ClienteId INT NOT NULL,
    Placa VARCHAR(10) NOT NULL UNIQUE,
    Marca VARCHAR(50) NOT NULL,
    Modelo VARCHAR(50) NOT NULL,
    Ano INT NOT NULL,
    Cor VARCHAR(30) NOT NULL,
    DataCadastro DATETIME DEFAULT GETDATE(),
    CONSTRAINT FK_Veiculos_Clientes FOREIGN KEY (ClienteId) REFERENCES Clientes(Id) ON DELETE CASCADE
);

-- 4. Solicitacoes
CREATE TABLE Solicitacoes (
    Id INT PRIMARY KEY IDENTITY(1,1),
    Protocolo VARCHAR(20) NOT NULL UNIQUE,
    ClienteId INT NOT NULL,
    VeiculoId INT NOT NULL,
    ServicoDesejado VARCHAR(100) NOT NULL,
    Observacoes NVARCHAR(MAX) NULL,
    Status VARCHAR(30) NOT NULL DEFAULT 'Em Análise',
    DataSolicitacao DATETIME DEFAULT GETDATE(),
    CONSTRAINT FK_Solicitacoes_Clientes FOREIGN KEY (ClienteId) REFERENCES Clientes(Id),
    CONSTRAINT FK_Solicitacoes_Veiculos FOREIGN KEY (VeiculoId) REFERENCES Veiculos(Id)
);

-- 5. Uploads
CREATE TABLE Uploads (
    Id INT PRIMARY KEY IDENTITY(1,1),
    SolicitacaoId INT NULL,
    OrdemServicoId INT NULL,
    CaminhoArquivo VARCHAR(255) NOT NULL,
    TipoArquivo VARCHAR(50) NOT NULL,
    DataUpload DATETIME DEFAULT GETDATE(),
    CONSTRAINT FK_Uploads_Solicitacoes FOREIGN KEY (SolicitacaoId) REFERENCES Solicitacoes(Id)
);

-- 6. Orcamentos
CREATE TABLE Orcamentos (
    Id INT PRIMARY KEY IDENTITY(1,1),
    NumeroOrcamento VARCHAR(20) NOT NULL UNIQUE,
    SolicitacaoId INT NOT NULL,
    ClienteId INT NOT NULL,
    VeiculoId INT NOT NULL,
    ValorMaoDeObra DECIMAL(18,2) NOT NULL DEFAULT 0.00,
    Desconto DECIMAL(18,2) NOT NULL DEFAULT 0.00,
    ValorTotal DECIMAL(18,2) NOT NULL DEFAULT 0.00,
    Validade DATETIME NOT NULL,
    Status VARCHAR(30) NOT NULL DEFAULT 'Aguardando Aprovação',
    DataCriacao DATETIME DEFAULT GETDATE(),
    CONSTRAINT FK_Orcamentos_Solicitacoes FOREIGN KEY (SolicitacaoId) REFERENCES Solicitacoes(Id),
    CONSTRAINT FK_Orcamentos_Clientes FOREIGN KEY (ClienteId) REFERENCES Clientes(Id),
    CONSTRAINT FK_Orcamentos_Veiculos FOREIGN KEY (VeiculoId) REFERENCES Veiculos(Id)
);

-- 7. ItensOrcamento
CREATE TABLE ItensOrcamento (
    Id INT PRIMARY KEY IDENTITY(1,1),
    OrcamentoId INT NOT NULL,
    DescricaoServico VARCHAR(200) NOT NULL,
    Valor DECIMAL(18,2) NOT NULL,
    CONSTRAINT FK_ItensOrcamento_Orcamentos FOREIGN KEY (OrcamentoId) REFERENCES Orcamentos(Id) ON DELETE CASCADE
);

-- 8. OrdensDeServico
CREATE TABLE OrdensDeServico (
    Id INT PRIMARY KEY IDENTITY(1,1),
    OrcamentoId INT NOT NULL UNIQUE,
    ClienteId INT NOT NULL,
    VeiculoId INT NOT NULL,
    EtapaKanban VARCHAR(50) NOT NULL DEFAULT 'Aprovado',
    DataInicio DATETIME NULL,
    DataPrevisao DATETIME NULL,
    DataEntrega DATETIME NULL,
    StatusFinanceiro VARCHAR(30) NOT NULL DEFAULT 'Pendente',
    DataCriacao DATETIME DEFAULT GETDATE(),
    CONSTRAINT FK_OrdensDeServico_Orcamentos FOREIGN KEY (OrcamentoId) REFERENCES Orcamentos(Id),
    CONSTRAINT FK_OrdensDeServico_Clientes FOREIGN KEY (ClienteId) REFERENCES Clientes(Id),
    CONSTRAINT FK_OrdensDeServico_Veiculos FOREIGN KEY (VeiculoId) REFERENCES Veiculos(Id)
);

-- 9. HistoricoStatus
CREATE TABLE HistoricoStatus (
    Id INT PRIMARY KEY IDENTITY(1,1),
    OrdemServicoId INT NOT NULL,
    EtapaAnterior VARCHAR(50) NOT NULL,
    EtapaNova VARCHAR(50) NOT NULL,
    DataAlteracao DATETIME DEFAULT GETDATE(),
    Observacao VARCHAR(255) NULL,
    CONSTRAINT FK_HistoricoStatus_OrdensDeServico FOREIGN KEY (OrdemServicoId) REFERENCES OrdensDeServico(Id)
);

-- 10. Notificacoes
CREATE TABLE Notificacoes (
    Id INT PRIMARY KEY IDENTITY(1,1),
    ClienteId INT NOT NULL,
    Tipo VARCHAR(20) NOT NULL, -- Email ou WhatsApp
    Mensagem NVARCHAR(MAX) NOT NULL,
    StatusEnvio VARCHAR(20) NOT NULL DEFAULT 'Enviado',
    DataEnvio DATETIME DEFAULT GETDATE(),
    CONSTRAINT FK_Notificacoes_Clientes FOREIGN KEY (ClienteId) REFERENCES Clientes(Id)
);

-- 11. Pagamentos / Financeiro
CREATE TABLE Pagamentos (
    Id INT PRIMARY KEY IDENTITY(1,1),
    OrdemServicoId INT NOT NULL,
    TipoTransacao VARCHAR(10) NOT NULL, -- Receita / Despesa
    Descricao VARCHAR(150) NOT NULL,
    Valor DECIMAL(18,2) NOT NULL,
    DataTransacao DATETIME DEFAULT GETDATE(),
    CONSTRAINT FK_Pagamentos_OrdensDeServico FOREIGN KEY (OrdemServicoId) REFERENCES OrdensDeServico(Id)
);

-- Índices de Performance
CREATE INDEX IX_Clientes_CPF ON Clientes(CPF);
CREATE INDEX IX_Veiculos_Placa ON Veiculos(Placa);
CREATE INDEX IX_Solicitacoes_Protocolo ON Solicitacoes(Protocolo);
CREATE INDEX IX_Orcamentos_Numero ON Orcamentos(NumeroOrcamento);