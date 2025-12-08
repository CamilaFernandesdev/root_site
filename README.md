# ROOT Holding - Site Institucional

Site institucional minimalista e elegante para a holding ROOT, seguindo o estilo Japandi Tech que combina minimalismo japonês e clareza escandinava.

## 🚀 Tecnologias

- **React 18** - Biblioteca JavaScript para construção de interfaces
- **Vite** - Build tool moderna e rápida
- **CSS Modules** - Estilos componentizados

## 📦 Instalação

```bash
npm install
```

## 🛠️ Desenvolvimento

Para iniciar o servidor de desenvolvimento:

```bash
npm run dev
```

O site estará disponível em `http://localhost:5173`

## 🏗️ Build

Para gerar a versão de produção:

```bash
npm run build
```

Os arquivos estarão na pasta `dist/`

## 📁 Estrutura do Projeto

```
root_site/
├── src/
│   ├── components/          # Componentes React
│   │   ├── Header/
│   │   ├── Hero/
│   │   ├── About/
│   │   ├── Verticals/
│   │   ├── VerticalCard/
│   │   ├── Manifesto/
│   │   └── Footer/
│   ├── styles/             # Estilos globais
│   ├── App.jsx             # Componente principal
│   └── main.jsx            # Entry point
├── index.html
├── vite.config.js
└── package.json
```

## 🎨 Design

O design segue o conceito **Japandi Tech**, caracterizado por:

- Paleta de cores neutras com acentos terracota
- Tipografia leve e elegante (Manrope)
- Espaçamento generoso e respiração visual
- Microinterações orgânicas e suaves
- Layout responsivo e fluido

## 📝 Componentes

- **Header**: Navegação sticky com logo e menu
- **Hero**: Seção principal com título e CTA
- **About**: Sobre a ROOT com visual orgânico
- **Verticals**: Cards das verticais da holding
- **Manifesto**: Frases de valores em tela cheia
- **Footer**: Rodapé com contato e redes sociais
