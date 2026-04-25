# The Focus Spell 🧙‍♂️⚔️

![Status do Projeto](https://img.shields.io/badge/status-concluído-brightgreen)
![Mobile First](https://img.shields.io/badge/mobile-first-purple)

> Pomodoro timer com tema medieval e fantasia, desenvolvido com HTML, CSS e JavaScript puro. Com partículas mágicas, modal de feitiços, sistema de sessões e uma experiência visual imersiva.

### ✨ [Veja o site ao vivo aqui!](https://anaflgg.github.io/pomodoro-focus-spell/)

---

### 📸 Screenshots

#### 💻 Desktop
![Desktop Screenshot](./assets/img/print-desktop.png)

#### 📱 Mobile
![Mobile Screenshot](./assets/img/print-mobile.png)

---

### 📖 Sobre o Projeto

The Focus Spell é um Pomodoro timer temático onde o usuário escolhe seu "feitiço" de foco: Clássico (25min), Rápido (15min) ou Longo (30min). O app conta o tempo, exibe uma barra de progresso, salva as sessões completas no navegador e conta com partículas douradas e roxas animadas no fundo. O layout é mobile first e se adapta para desktop em duas colunas com divisor visual roxo.

---

### 🚀 Tecnologias Utilizadas

- HTML5
- CSS3
- JavaScript puro
- Google Fonts (Cinzel Decorative, Cinzel, Lora)
- localStorage para persistência de dados

---

### 🧠 Aprendizados

- Animações com `@keyframes` para partículas e botões
- Renderização dinâmica de componentes com `createElement` e `appendChild`
- Controle de estado visual com `classList.toggle`, `add` e `remove`
- Uso de `dataset` para vincular dados aos elementos HTML
- Controle de estado da aplicação com variáveis JavaScript (`isRunning`, `isFocus`, `activeSpell`)
- Uso de `setInterval` e `clearInterval` para controle do timer
- Persistência de dados com `localStorage`

---

### 🐛 Desafios e Soluções

- **Divisor desktop invisível** — o `.card-divider` estava sem `grid-column`, `grid-row` e `background` dentro do media query, então existia no DOM mas era invisível. Resolvido adicionando as propriedades completas.
- **Reiniciar ignorava o feitiço ativo** — o `resetTimer` sempre voltava para `25 * 60` fixo. Corrigido usando `activeSpell.focus * 60` para respeitar o feitiço selecionado.
- **Card encolhia ao pausar** — o texto "Pausado" era maior que "Pausar" e empurrava o layout. Resolvido com `min-width: 120px` no botão de pausa.
- **Estado dos botões inconsistente** — ao trocar de feitiço enquanto pausado, o botão Pausar ficava amarelo com texto "Pausado". Resolvido resetando as classes e o innerHTML dos botões dentro do `selectSpell`.

---

### 🎮 Funcionalidades

- ⏱️ Timer Pomodoro com 3 modos de feitiço
- 🎨 Partículas mágicas animadas no fundo
- 📱 Layout responsivo mobile first
- 💾 Sessões completas salvas no navegador
- ✨ Feedback visual nos botões com animação de clique
- 🌙 Modal de feitiços no mobile, coluna lateral no desktop

---

### 👷 Como executar o projeto

Projeto estático, não precisa instalar nada.

1. Clone o repositório:
```bash
git clone https://github.com/anaflgg/pomodoro-focus-spell.git