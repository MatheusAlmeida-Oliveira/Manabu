# Manabu

**Uma plataforma web para acompanhar, organizar e analisar sua rotina de estudos.**

Manabu (学ぶ) é uma palavra japonesa que significa "aprender". O projeto tem como objetivo desenvolver uma plataforma web que permita aos estudantes organizar suas atividades, registrar sessões de estudo e acompanhar seu progresso por meio de estatísticas.

A proposta surgiu da vontade de desenvolver uma alternativa web a aplicativos de acompanhamento de estudos, priorizando praticidade, desempenho e uma experiência simples de utilizar.

## Status do projeto

O Manabu está em desenvolvimento.

Atualmente, o backend já possui uma estrutura organizada em camadas e funcionalidades de autenticação, gerenciamento de atividades e registro de sessões de estudo.

O frontend está sendo desenvolvido com React e Vite, com foco na construção da interface e integração com a API.

## Objetivos

- Organizar atividades e matérias de estudo.
- Registrar sessões de estudo por meio de um cronômetro.
- Acompanhar o tempo dedicado aos estudos.
- Visualizar estatísticas e histórico de produtividade.
- Oferecer uma experiência acessível diretamente pelo navegador.

## Tecnologias

**Backend**
- Node.js
- Express
- MariaDB
- mysql2
- JWT (jsonwebtoken)
- bcryptjs

**Frontend**
- React
- Vite
- JavaScript
- HTML5
- CSS3

**Ferramentas**
- Git e GitHub
- npm
- Visual Studio Code
- REST Client

## Estrutura do projeto

```text
Manabu/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
├── public/
│   ├── css/
│   ├── js/
│   ├── pages/
│   └── index.html
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── app.js
│   └── server.js
├── .env
├── .gitignore
├── package.json
└── package-lock.json
```

## Autor

Desenvolvido por [Matheus Almeida](https://github.com/MatheusAlmeida-Oliveira), estudante de Engenharia de Software na Universidade Federal do Ceará (UFC).

---
