# 🎉 Landing Page — Festa de Aniversário

Projeto de estudo: landing page de evento (aniversário) construída com **HTML,
SCSS e JavaScript**, com **Gulp** compilando o SCSS e **Parcel** empacotando o
resultado final (HTML + CSS + JS), com animações via **AOS (Animate on
Scroll)**.

## 📁 Estrutura do projeto

```
lading/
├── index.html              # Página principal
├── gulpfile.js              # Task do Gulp que compila o SCSS
├── package.json             # Dependências e scripts
├── src/
│   ├── scss/
│   │   ├── _variables.scss  # Variáveis SCSS + CSS custom properties
│   │   └── style.scss       # Estilos gerais (header, hero, cards, etc.)
│   ├── css/
│   │   └── style.css        # CSS gerado pelo Gulp (não versionado)
│   └── js/
│       └── script.js        # Contagem regressiva, AOS e menu mobile
```

## ▶️ Como rodar

Pré-requisito: ter o **Node.js** instalado (versão 16 ou superior).

1. Abra o terminal na pasta do projeto (`D:\lading`).
2. Instale as dependências:

   ```bash
   npm install
   ```

3. Rode o servidor de desenvolvimento (compila o SCSS com o Gulp, observa
   mudanças e sobe o Parcel com hot reload):

   ```bash
   npm start
   ```

   O Parcel vai abrir o projeto em `http://localhost:1234`.

4. Para gerar a versão final otimizada (pasta `dist/`), pronta para entrega:

   ```bash
   npm run build
   ```

   Esse comando primeiro roda o Gulp (`sass`) para gerar `src/css/style.css`
   e depois o Parcel para empacotar/minificar tudo.

### Scripts disponíveis

| Script              | O que faz                                              |
| ------------------- | ------------------------------------------------------- |
| `npm run sass`       | Compila o SCSS uma vez (Gulp)                           |
| `npm run sass:watch` | Compila o SCSS e observa mudanças (Gulp)                |
| `npm start`          | Gulp watch + Parcel dev server rodando juntos            |
| `npm run build`      | Compila o SCSS e gera o build final de produção (`dist/`) |
| `npm run clean`      | Remove `dist/`, `.parcel-cache/` e `src/css/`            |

## 🧩 O que foi implementado

- **Design simples**: paleta de cores em roxo/coral com gradientes,
  tipografia Poppins (títulos) + Inter (texto), espaçamento consistente via
  variáveis, sem excesso de sombras/efeitos.
- **Hero** da landing page com título, subtítulo, informações rápidas do
  evento e ilustração em SVG.
- **Cabeçalho** fixo, com logo usando pseudo-elemento `::before` e menu
  responsivo (hambúrguer no mobile).
- **Responsividade** completa: header, grid de cards e hero se adaptam a
  tablet e celular.
- **Gradientes** de fundo aplicados via CSS (`--gradient-primary` e
  `--gradient-dark`).
- **Variáveis CSS** (`:root`) para cores, tipografia, espaçamento, raio de
  borda e sombra.
- **Animações AOS** em seções e elementos ao rolar a página.
- **Contagem regressiva** funcional (dias/horas/minutos/segundos) até
  19/04/2027 às 19h — data do meu aniversário (nasci em 19/04/1991) — usando
  `new Date()`, `getTime()`, `setInterval()` e `clearInterval()` quando a
  contagem termina.
- **Botão de compra do ingresso** com feedback ao usuário.

## ✏️ Personalização rápida

- **Data do evento**: altere a constante `eventDate` em
  `src/js/script.js` (linha com `new Date('2027-04-19T19:00:00')`).
- **Nome/local/traje**: edite os textos diretamente no `index.html`
  (seções `hero`, `sobre` e `ingressos`).
- **Cores**: ajuste as variáveis em `src/scss/_variables.scss`.
