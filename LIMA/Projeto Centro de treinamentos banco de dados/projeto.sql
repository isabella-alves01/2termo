-- Active: 1794488659279@@127.0.0.1@3308@gestao_escolar
DROP DATABASE IF EXISTS gestao_escolar;

CREATE DATABASE gestao_escolar;

USE gestao_escolar;



-- 1. DDL - ESTRUTURA DAS TABELAS E CONSTRAINTS


CREATE TABLE gestao (
    id_gestao INT NOT NULL AUTO_INCREMENT,
    nome_responsavel VARCHAR(100) NOT NULL,
    cpf_responsavel VARCHAR(15) NOT NULL UNIQUE,
    valor_mensalidade DECIMAL(10,2) NOT NULL CHECK (valor_mensalidade >= 0),
    matricula_aluno VARCHAR(1000) NOT NULL,
    PRIMARY KEY (id_gestao)
);

CREATE TABLE cursos (
    id_cursos INT NOT NULL AUTO_INCREMENT,
    nome_curso VARCHAR(50) NOT NULL,
    categoria_curso VARCHAR(30) NOT NULL,
    carga_horaria_curso INT NOT NULL CHECK (carga_horaria_curso > 0),
    descricao_curso VARCHAR(500),
    status_cursos VARCHAR(20) NOT NULL DEFAULT 'Ativo',
    PRIMARY KEY (id_cursos)
);

CREATE TABLE instrutores (
    id_instrutores INT NOT NULL AUTO_INCREMENT,
    nome_instrutor VARCHAR(80) NOT NULL,
    cpf_instrutor VARCHAR(14) NOT NULL UNIQUE,
    telefone_instrutor VARCHAR(15) NOT NULL,
    cargo VARCHAR(30) NOT NULL,
    carga_horaria_instrutor INT NOT NULL CHECK (carga_horaria_instrutor > 0),
    frequencia_trabalhados_por_semana VARCHAR(50) NOT NULL,
    PRIMARY KEY (id_instrutores)
);

CREATE TABLE alunos (
    id_aluno INT NOT NULL AUTO_INCREMENT,
    nome_aluno VARCHAR(100) NOT NULL,
    cpf_aluno VARCHAR(14) NOT NULL UNIQUE,
    email_aluno VARCHAR(100) NOT NULL UNIQUE,
    telefone_aluno VARCHAR(15) NOT NULL,
    idade_aluno INT NOT NULL CHECK (idade_aluno > 0),
    ano_escolar VARCHAR(20) NOT NULL,
    id_gestao INT NOT NULL,
    PRIMARY KEY (id_aluno),
    FOREIGN KEY (id_gestao) REFERENCES gestao (id_gestao)
);

CREATE TABLE turmas (
    id_turma INT NOT NULL AUTO_INCREMENT,
    nome_turma VARCHAR(30) NOT NULL,
    turno VARCHAR(20) NOT NULL,
    sala VARCHAR(20) NOT NULL,
    horario_inicio_aula TIME NOT NULL,
    frequencia_por_semana VARCHAR(40) NOT NULL,
    quantidade_vagas INT NOT NULL CHECK (quantidade_vagas > 0),
    ano_conclusao INT NOT NULL,
    id_cursos INT NOT NULL,
    id_instrutores INT NOT NULL,
    PRIMARY KEY (id_turma),
    FOREIGN KEY (id_cursos) REFERENCES cursos (id_cursos),
    FOREIGN KEY (id_instrutores) REFERENCES instrutores (id_instrutores)
);

CREATE TABLE alunos_turmas (
    id_aluno INT NOT NULL,
    id_turma INT NOT NULL,
    data_inscricao DATE NOT NULL,
    PRIMARY KEY (id_aluno, id_turma),
    FOREIGN KEY (id_aluno) REFERENCES alunos (id_aluno),
    FOREIGN KEY (id_turma) REFERENCES turmas (id_turma)
);


-- 2. DML - CARGA INICIAL E MANIPULAÇÃO SEGURA DE DADOS


-- 4 Responsáveis (gestao)
INSERT INTO gestao (nome_responsavel, cpf_responsavel, valor_mensalidade, matricula_aluno) VALUES
('Marcos Silva', '111.222.333-44', 350.00, 'RG, CPF, comprovante de residência, histórico escolar'),
('Patrícia Souza', '222.333.444-55', 420.50, 'RG, CPF, comprovante de residência'),
('Roberto Lima', '333.444.555-66', 300.00, 'RG, CPF, certidão de nascimento, histórico escolar'),
('Fernanda Costa', '444.555.666-77', 450.00, 'RG, CPF, comprovante de residência, foto 3x4');

-- 4 Cursos (cursos)
INSERT INTO cursos (nome_curso, categoria_curso, carga_horaria_curso, descricao_curso, status_cursos) VALUES
('Informática Básica', 'Tecnologia', 60, 'Introdução ao uso do computador, Word, Excel e internet.', 'Ativo'),
('Programação Web', 'Tecnologia', 120, 'Criação de sites com HTML, CSS e JavaScript.', 'Em curso'),
('Inglês Intermediário', 'Idiomas', 80, 'Conversação, leitura e gramática do nível intermediário.', 'Ativo'),
('Robótica', 'Tecnologia', 100, 'Montagem e programação de pequenos robôs.', 'Concluído');

-- 4 Docentes (instrutores)
INSERT INTO instrutores (nome_instrutor, cpf_instrutor, telefone_instrutor, cargo, carga_horaria_instrutor, frequencia_trabalhados_por_semana) VALUES
('Carlos Eduardo Mendes', '555.666.777-88', '(11) 91111-1111', 'Professor Titular', 40, 'Segunda a Sexta'),
('Juliana Alves', '666.777.888-99', '(11) 92222-2222', 'Coordenador', 30, 'Segunda, Quarta e Sexta'),
('Lucas Ferreira', '777.888.999-00', '(11) 93333-3333', 'Monitor', 20, 'Terça e Quinta'),
('Ana Beatriz Rocha', '888.999.000-11', '(11) 94444-4444', 'Professor Titular', 36, 'Segunda a Quinta');

-- 8 Estudantes (alunos)
INSERT INTO alunos (nome_aluno, cpf_aluno, email_aluno, telefone_aluno, idade_aluno, ano_escolar, id_gestao) VALUES
('Pedro Henrique Silva', '100.200.300-01', 'pedro.silva@email.com', '(11) 95555-0001', 16, '2º ano EM', 1),
('Mariana Silva', '100.200.300-02', 'mariana.silva@email.com', '(11) 95555-0002', 14, '9º ano EF', 1),
('Gabriel Souza', '100.200.300-03', 'gabriel.souza@email.com', '(11) 95555-0003', 15, '1º ano EM', 2),
('Larissa Lima', '100.200.300-04', 'larissa.lima@email.com', '(11) 95555-0004', 17, '3º ano EM', 3),
('Rafael Costa', '100.200.300-05', 'rafael.costa@email.com', '(11) 95555-0005', 16, '2º ano EM', 4),
('Beatriz Costa', '100.200.300-06', 'beatriz.costa@email.com', '(11) 95555-0006', 13, '8º ano EF', 4),
('Thiago Lima', '100.200.300-07', 'thiago.lima@email.com', '(11) 95555-0007', 15, '1º ano EM', 3),
('Camila Souza', '100.200.300-08', 'camila.souza@email.com', '(11) 95555-0008', 16, '2º ano EM', 2);

-- 5 Turmas (turmas)
INSERT INTO turmas (nome_turma, turno, sala, horario_inicio_aula, frequencia_por_semana, quantidade_vagas, ano_conclusao, id_cursos, id_instrutores) VALUES
('INFO-A', 'Manhã', 'Sala 01', '08:00:00', 'Segunda e Quarta', 20, 2026, 1, 3),
('WEB-A', 'Tarde', 'Lab 02', '14:00:00', 'Terça e Quinta', 15, 2027, 2, 1),
('ING-A', 'Noite', 'Sala 03', '19:00:00', 'Segunda e Quarta', 25, 2026, 3, 4),
('WEB-B', 'Noite', 'Lab 02', '19:30:00', 'Terça e Quinta', 15, 2027, 2, 1),
('ROB-A', 'Manhã', 'Lab 01', '09:00:00', 'Sexta', 10, 2025, 4, 2);

-- 12 Matrículas iniciais (alunos_turmas)
INSERT INTO alunos_turmas (id_aluno, id_turma, data_inscricao) VALUES
(1, 2, '2026-02-01'), (1, 3, '2026-02-01'),
(2, 1, '2026-02-03'),
(3, 2, '2026-02-05'), (3, 3, '2026-02-05'),
(4, 2, '2026-02-07'), (4, 4, '2026-02-07'),
(5, 5, '2026-02-10'),
(6, 1, '2026-02-10'),
(7, 3, '2026-02-12'),
(8, 2, '2026-02-15'), (8, 4, '2026-02-15');

-- UPDATES e DELETE seguros
UPDATE alunos SET telefone_aluno = '(11) 96666-0002' WHERE id_aluno = 2;
UPDATE gestao SET valor_mensalidade = valor_mensalidade * 1.10 WHERE id_gestao = 3;
DELETE FROM alunos_turmas WHERE id_aluno = 7 AND id_turma = 3;


-- 3. TCL - TRANSAÇÃO DE MATRÍCULA


START TRANSACTION;

INSERT INTO alunos (nome_aluno, cpf_aluno, email_aluno, telefone_aluno, idade_aluno, ano_escolar, id_gestao)
VALUES ('Vinícius Souza', '100.200.300-09', 'vinicius.souza@email.com', '(11) 95555-0009', 15, '1º ano EM', 2);

INSERT INTO alunos_turmas (id_aluno, id_turma, data_inscricao)
VALUES (LAST_INSERT_ID(), 1, CURDATE());

COMMIT;


-- 4. INDEX


CREATE INDEX idx_alunos_nome ON alunos(nome_aluno);
CREATE INDEX idx_cursos_categoria_status ON cursos(categoria_curso, status_cursos);
CREATE INDEX idx_turmas_turno ON turmas(turno);


-- 5. DQL - CONSULTAS DE NEGÓCIO


-- 1. INSERÇÃO DE DADOS (MATRÍCULA)


INSERT INTO alunos_turmas (id_aluno, id_turma, data_inscricao)
VALUES (LAST_INSERT_ID(), 1, CURDATE());


-- 2. ATUALIZAÇÕES E EXCLUSÃO


UPDATE alunos SET telefone_aluno = '(11) 96666-0002' WHERE id_aluno = 2;
UPDATE gestao SET valor_mensalidade = valor_mensalidade * 1.10 WHERE id_gestao = 3;
DELETE FROM alunos_turmas WHERE id_aluno = 7 AND id_turma = 3;


-- 3. CONSULTAS E RELATÓRIOS (SELECT)


SELECT nome_curso, carga_horaria_curso, status_cursos
FROM cursos
WHERE categoria_curso = 'Tecnologia'
  AND status_cursos <> 'Concluído';


SELECT a.nome_aluno, g.nome_responsavel, g.valor_mensalidade
FROM alunos a
INNER JOIN gestao g ON a.id_gestao = g.id_gestao
ORDER BY a.nome_aluno;


SELECT t.nome_turma, c.nome_curso, i.nome_instrutor, t.turno, t.horario_inicio_aula
FROM turmas t
INNER JOIN cursos c ON t.id_cursos = c.id_cursos
INNER JOIN instrutores i ON t.id_instrutores = i.id_instrutores
ORDER BY t.nome_turma;


SELECT a.nome_aluno, t.nome_turma, c.nome_curso, at.data_inscricao
FROM alunos_turmas at
INNER JOIN alunos a ON at.id_aluno = a.id_aluno
INNER JOIN turmas t ON at.id_turma = t.id_turma
INNER JOIN cursos c ON t.id_cursos = c.id_cursos
ORDER BY a.nome_aluno, t.nome_turma;


SELECT t.nome_turma,
       t.quantidade_vagas,
       COUNT(at.id_aluno) AS total_alunos,
       t.quantidade_vagas - COUNT(at.id_aluno) AS vagas_restantes
FROM turmas t
LEFT JOIN alunos_turmas at ON t.id_turma = at.id_turma
GROUP BY t.id_turma, t.nome_turma, t.quantidade_vagas
ORDER BY total_alunos DESC;


SELECT i.nome_instrutor, i.cargo, COUNT(t.id_turma) AS total_turmas
FROM instrutores i
LEFT JOIN turmas t ON i.id_instrutores = t.id_instrutores
GROUP BY i.id_instrutores, i.nome_instrutor, i.cargo;


SELECT g.nome_responsavel, COUNT(a.id_aluno) AS total_alunos
FROM gestao g
INNER JOIN alunos a ON g.id_gestao = a.id_gestao
GROUP BY g.id_gestao, g.nome_responsavel
HAVING COUNT(a.id_aluno) > 1;


SELECT ROUND(AVG(valor_mensalidade), 2) AS media_mensalidade,
       SUM(valor_mensalidade) AS soma_mensalidades
FROM gestao;


SELECT * FROM alunos


DELETE FROM alunos WHERE id_aluno = 7

-- Nosso banco de dados