# Sistema de Gestão de Resíduos (API Back-end)

API REST desenvolvida para o gerenciamento de ocorrências de descarte de resíduos e controle de usuários, permitindo registrar, listar, atualizar, excluir e acompanhar o resumo de resíduos tratados.

## Tecnologias Utilizadas

* **Node.js** - Ambiente de execução JavaScript
* **Express (v5)** - Framework para criação das rotas e servidor HTTP
* **MariaDB / MySQL** - Banco de dados relacional
* **MySQL2** - Driver de conexão entre o Node.js e o banco de dados
* **Thunder Client / Insomnia / Postman** - Ferramentas para testes das requisições HTTP

---

## Diagrama de Classes

```mermaid
classDiagram
    class Usuario {
        +int id
        +string nome
        +string email
        +string senha
        +criar()
        +listar()
        +atualizar()
        +excluir()
        +login()
    }

    class Ocorrencia {
        +int id
        +int usuarioId
        +string local
        +string tipoResiduo
        +enum nivelRisco
        +date data
        +enum status
        +criar()
        +listar()
        +atualizar()
        +excluir()
        +resumoTratados()
    }

    Usuario "1" --> "0..*" Ocorrencia : registra
```

---

## Passo a Passo para Testar o Projeto

### 1. Pré-requisitos
Certifique-se de ter instalado em sua máquina:
* [Node.js](https://nodejs.org)
* Servidor de banco de dados **MariaDB** ou **MySQL** (ex: XAMPP, Laragon ou MySQL Workbench)

### 2. Clonar o repositório
```bash
git clone https://github.com
cd sesi_pbe1_node_mariadb_residuos_2026
```

### 3. Configurar o Banco de Dados
1. Inicie o serviço do **MySQL / MariaDB** no seu painel (ex: XAMPP).
2. Abra o seu gerenciador de banco de dados (phpMyAdmin, HeidiSQL, DBeaver ou terminal).
3. Execute o script SQL localizado na pasta do projeto (`script.sql`) para criar o banco `gestao_residuos`, as tabelas e os dados iniciais de exemplo.

### 4. Instalar as dependências e iniciar o servidor
No terminal, dentro da pasta raiz do projeto, execute:
```bash
npm install
npm run dev
```
O servidor iniciará na porta **3000** com a mensagem:
> `Servidor rodando na porta 3000`
> `Banco de dados MariaDB conectado com sucesso!`

---

## Endpoints da API

### Usuários

| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `POST` | `/login` | Autentica um usuário com e-mail e senha |
| `POST` | `/usuarios` | Cadastra um novo usuário |
| `GET` | `/usuarios` | Lista todos os usuários cadastrados |
| `PUT` | `/usuarios/:id` | Atualiza nome e e-mail de um usuário |
| `DELETE` | `/usuarios/:id` | Remove um usuário pelo ID |

### Ocorrências

| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `POST` | `/ocorrencias` | Registra uma nova ocorrência de resíduo |
| `GET` | `/ocorrencias` | Lista todas as ocorrências |
| `PUT` | `/ocorrencias/:id` | Atualiza dados e status de uma ocorrência |
| `DELETE` | `/ocorrencias/:id` | Remove uma ocorrência pelo ID |
| `GET` | `/resumo` | Retorna o total de ocorrências com status `Tratado` |

---

## Prints dos Testes

> **Nota:** Substitua os caminhos abaixo pelos prints das suas requisições funcionando no Thunder Client, Insomnia ou Postman.

### Cadastro e Listagem de Usuários
![Teste Usuarios](./docs/criar_usuarios.jpg)
![Teste Usuarios](./docs/listar_usuarios.jpg)

### Login
![Teste Login](./docs/login_usuarios.jpg)

### Cadastro, Atualização e Listagem de Ocorrências
![Teste Ocorrencias](./docs/criar_ocorrencia.jpg)
![Teste Ocorrencias](./docs/atualizar_ocorrencia.jpg)
![Teste Ocorrencias](./docs/listar_ocorrencia.jpg)

### Resumo de Resíduos Tratados
![Teste Resumo](./docs/residuo.jpg)
