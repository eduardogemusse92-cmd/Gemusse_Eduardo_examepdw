# SIGEP-MZ

**Autor: Eduardo gemusse
**Curso:** Licenciatura em Informática, 2º ano | Programação de Design Web
**Universidade:** Universidade Licungo

## Descrição do site

O **SIGEP-MZ** (Sistema de Gestão e Divulgação de Oportunidades de Estágios Profissionais em Moçambique) aproxima estudantes universitários e de institutos técnicos de empresas e instituições que oferecem estágios.

## Problema e solução

Muitos estudantes não encontram estágio e muitas empresas não encontram candidatos. O site reúne as vagas num só lugar, com filtro por área e província, e permite a candidatura através de um formulário.

## Páginas

- `index.html`: apresentação do problema e da solução.
- `sobre.html`: missão, valores e públicos-alvo (estudantes, empresas e administradores).
- `servicos.html`: tabela de vagas com pesquisa, filtro por área e província e botão "Candidatar-me".
- `contacto.html`: formulário de candidatura com os dados do estudante (identificação, instituição, curso e vaga), validação e lista de candidaturas.

## Tecnologias

HTML, CSS (Flexbox, Grid e `@media`) e JavaScript.

## Funcionalidades

- Pesquisa de vagas por palavra, com filtro por área e província.
- Botão "Candidatar-me" que abre o formulário com a vaga já escolhida.
- Contador de caracteres na carta de motivação.
- Saudação de boas-vindas consoante a hora do dia.

## Nota

As vagas são ilustrativas, criadas para demonstração, e não representam ofertas reais das empresas indicadas. As candidaturas ficam guardadas no `localStorage` do navegador. Numa versão futura, seriam guardadas num servidor com base de dados.
