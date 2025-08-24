# Curiosity Dashboard — Frontend (Angular 19 + Material)

Aplicação **SPA** para gestão de perfis com camadas de informação  
(**Fatos & Dados, Interesses, Sentimentos, Valores**).  

O objetivo é fornecer uma visão consolidada de pessoas, com **autenticação** e **CRUD básico**.

> ⚠️ Este repositório contém **apenas o front-end**.  
> A API REST (.NET) encontra-se em repositório separado.  
> Configure a URL da API em `src/environments/environment.ts`.



---

## 👀 Preview
_(adicione aqui prints ou gifs do login, lista e formulário quando quiser)_

---

## ✨ Principais recursos
- 🔐 Login com JWT (validação de campos obrigatórios)
- 📋 Lista de perfis em tabela com busca e status
- 📝 Formulário de cadastro (campo Nome obrigatório)
- 🧩 Quatro camadas de informação:
  - Fatos & Dados
  - Interesses
  - Sentimentos
  - Valores
- 🔄 Interceptor adicionando `Authorization: Bearer <token>` automaticamente
- 📱 Layout responsivo com Angular Material (toolbar, sidenav, tabela, formulários)

---

## 🛠 Stack
- **Angular 19** (standalone components + Angular Material)
- **RxJS**
- **Angular Material** (Button, FormField, Input, Icon, Toolbar, Sidenav, Table, Tooltip, ProgressSpinner)

---

## 📦 Pré-requisitos
- [Node.js 20.x (LTS)](https://nodejs.org/en/download/)
- npm 10+
- Angular CLI 19+
```bash
npm i -g @angular/cli@19
