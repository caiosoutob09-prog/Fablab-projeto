# 📱 Aplicativo Mobile

## 📌 Sobre o projeto

Sistema web desenvolvido para auxiliar no gerenciamento dos materiais do FabLab do SENAI. A aplicação permite organizar itens, categorias e locais, além de registrar e acompanhar empréstimos e devoluções de materiais.

## 🎯 Objetivo (MVP)

* Organizar os materiais disponíveis no FabLab.
* Cadastrar e consultar itens, categorias e locais.
* Gerenciar usuários e administradores.
* Registrar empréstimos de materiais.
* Acompanhar prazos e devoluções.

## 🚀 Tecnologias utilizadas

* PHP 8.3 ou superior
* Laravel 13
* SQLite 
* Jquery (javascript)
* Vite
* CSS
* Git e GitHub

## 📲 Funcionalidades

* Cadastro, listagem, atualização e exclusão de itens.
* Organização dos itens por categorias e locais.
* Cadastro e gerenciamento de usuários.
* Login e logout de usuários e administradores.
* Registro e consulta de empréstimos.
* Atualização e exclusão de registros de empréstimos.
* Controle de acesso a operações administrativas por middleware.
* API REST para gerenciamento dos dados.

## ⚙️ Como executar o projeto

```bash
# Clonar repositório
git clone https://github.com/caiosoutob09-prog/Fablab-projeto
# Acessar pasta
cd fablab-projeto

# Instalar dependências
npm install

# Instalar as dependências do PHP
composer install

```

## 🔌 Integração com API

A aplicação consome uma API REST desenvolvida em Laravel.

👉 Endpoints utilizados:

*Usuários: POST /api/cadastrar_usuario, GET /api/listar_usuario, PUT /api/atualizar_usuario, DELETE /api/deletar_usuario
*Autenticação: POST /api/login, DELETE /api/logout, GET /api/user
*Administrador: POST /api/loginadm, DELETE /api/logoutadm
*Itens: POST /api/cadastrar_item, GET /api/listar_items, PUT /api/atualizar_item, DELETE /api/deletar_item
*Categorias: POST /api/cadastrar_categoria, GET /api/listar_categorias, PUT /api/atualizar_categoria, DELETE /api/deletar_categoria
*Locais: POST /api/cadastrar_local, GET /api/listar_locais, PUT /api/atualizar_local, DELETE /api/deletar_local
*Empréstimos: POST /api/emprestar, GET /api/listar_emprestimos, PUT /api/atualizar_emprestimo, DELETE /api/deletar_emprestimo

📬 Documentação completa da API:
👉 https://documenter.getpostman.com/view/58957237/2sBYHUReSb

## 📂 Estrutura do projeto

```
app/
 ├── Http/
 │   ├── Controllers/   # Regras e operações do sistema
 │   └── Middleware/    # Controle de autenticação e permissões
 └── Models/            # Modelos de dados

database/
 └── migrations/        # Estrutura do banco de dados

resources/
 └── views/             # Telas da aplicação

routes/
 ├── api.php            # Rotas da API REST
 └── web.php            # Rotas das páginas web

public/                 # Arquivos públicos
```

## 📄 Documentação completa

* 📘 Documentação: https://sesisenaispedu-my.sharepoint.com/:w:/r/personal/caio_barbosa21_senaisp_edu_br/_layouts/15/doc2.aspx?sourcedoc=%7BC5F28C5D-B77C-47AA-AA05-CE6CF08CDF85%7D&file=Documentacao_do_Projeto_FabLab_Caio.docx&action=default&mobileredirect=true&DefaultItemOpen=1&wdPreviousSession=52f0063d-ff58-49c9-bbda-1d6cee682073&wdPreviousSessionSrc=AppHomeWeb&usid=46cb3b23-5962-4c58-8224-7e9f767217da
* 📬 API (Postman): https://documenter.getpostman.com/view/58957237/2sBYHUReSb
* 🎨 Protótipo (Figma): https://www.figma.com/proto/yxedG8UpSLV4zvr8JGdqAT/Sem-t%C3%ADtulo?node-id=0-1&t=pdRwFcUFCZ5HPDPZ-1
* 📊 Trello: https://trello.com/invite/b/6ab10ede1b16016f5c396122/ATTI44ee94a8f3b5c94b6afe1f1eb83f9d26DA965CA7/caiotrello

## 👨‍💻 Autor

Caio Souto Barbosa