# 🚀 Focus Dashboard

![Status do Projeto](https://img.shields.io/badge/Status-Concluído-warning?style=for-the-badge)
![Tecnologia Principal](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Frontend](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

## 📌 Sobre o Projeto

Focus Dashboard é uma aplicação web para gerenciamento de tempo de foco, desenvolvida para ajudar usuários a serem mais produtivos através de técnicas de Pomodoro e acompanhamento de sessões. O projeto permite configurar timers personalizáveis, visualizar relatórios e acompanhar estatísticas de produtividade com gráfico interativo.

## ⚙️ Arquitetura e Padrões

- **Arquitetura:** SPA (Single Page Application) com TypeScript vanilla
- **Design Patterns:** Module Pattern, Observer Pattern para gerenciamento de estado
- **Boas Práticas:** Separação de responsabilidades (utils, user, assets), uso de localStorage para persistência, manipulação DOM imperativa

## 🚀 Funcionalidades Principais

- Timer de foco com modos personalizáveis (Focus, Short Break, Long Break)
- Relatórios diários e semanais de sessões
- Estatísticas de produtividade com gráficos (Chart.js)
- Configurações visuais personalizáveis
- Efeitos sonoros para início e fim de timers
- Persistência de dados no localStorage

## 💻 Tecnologias Utilizadas

### 🎨 Frontend

- **Linguagem:** TypeScript
- **Build Tool:** Vite
- **Estilização:** Tailwind CSS, DaisyUI
- **Gráfico:** Chart.js
- **Ícones:** Phosphor Icons

### 🛠️ Ferramentas Auxiliares

- [Vite](https://vitejs.dev/) (para desenvolvimento e build)
- [Tailwind CSS](https://tailwindcss.com/) (para estilização)
- [DaisyUI](https://daisyui.com/) (componentes UI)
- [Chart.js](https://www.chartjs.org/) (para visualização de dados)

## 🌐 Estrutura do Projeto

O projeto é organizado em módulos:

- `src/main.ts`: Ponto de entrada da aplicação
- `src/timer.ts`: Lógica do timer
- `src/user/`: Módulos relacionados ao usuário (settings, stats, report)
- `src/utils/`: Utilitários (chart, elements, sound-effects, etc.)
- `src/assets/`: Recursos estáticos

A aplicação disponível em https://focusdashboard.vercel.app
