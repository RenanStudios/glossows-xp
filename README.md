# 🖥️ Glossows XP

> Um sistema operacional fictício rodando direto no navegador, construído com HTML, CSS e JavaScript puro.

![Glossows XP](img/print1.png)

---

## ✨ Sobre o Projeto

**Glossows XP** é uma simulação de desktop estilo Windows feita inteiramente no front-end, sem nenhum framework ou back-end. O projeto conta com janelas arrastáveis, barra de tarefas, tela de bloqueio, menu Iniciar, múltiplos papéis de parede, contas de usuário, loja de apps, gerenciador de arquivos e um sistema completo de conquistas com XP.

---


## 📁 Estrutura de Arquivos

```
glossows-xp/
├── index.html        # Estrutura principal do sistema
├── style.css         # Estilos do sistema (skeuomorfismo, janelas, wallpapers)
├── script.js         # Lógica do sistema, apps, eventos e conquistas
├── mobile.css        # Ajustes para celular em modo paisagem
├── mobile-patch.js   # Toque nas janelas e aviso para girar o aparelho
├── extras.css/.js    # Sons, login, área de trabalho, janelas e Arquivos
├── store.css/.js     # Glossows Market, apps instaláveis, notificações e Pinball
├── taskmgr.css/.js   # Gerenciador de Tarefas
├── busca.css/.js     # Busca no menu Iniciar e Alt+Tab
├── icons.css         # Estilos dos ícones
├── README.md         # Informações e documentação do projeto
│
├── img/              # Imagens do sistema
│
├── audio/            # Sons do sistema (Player de Música)
│
└── fonts/            # Fontes usadas na interface
```

---

## 🧩 Aplicativos

| App | Descrição |
|---|---|
| 📁 **Arquivos** | Gerenciador com pastas, renomear, mover e Lixeira |
| 📝 **Bloco de Notas** | Editor de texto com salvar, abrir, importar, imprimir, localizar e substituir |
| 🎯 **Doogly** | Mecanismo de busca interno (com jogos secretos!) |
| 🔢 **Calculadora** | Calculadora com modo científico |
| 🎨 **Paint** | Editor de desenho que salva imagens PNG no sistema |
| 💻 **CMD** | Terminal com os comandos `help`, `date`, `ver`, `echo` e `cls` |
| 🐍 **Cobrinha** | Jogo clássico Snake |
| ✖️ **Jogo da Velha** | Lousa contra a IA, com 3 dificuldades e placar salvo |
| 🐦 **Glossy Bird** | Clone do Flappy Bird |
| 💩 **Lou** | Personagem interativo surpresa |
| ⚙️ **Configurações** | Painel de configurações do sistema |
| 💣 **Campo Minado** | Minesweeper clássico |
| 🎵 **Player de Música** | Player com várias skins, incluindo Winamp antigo e iPod |
| 🟦 **Tetris** | Tetris completo com pontuação |
| 🖥️ **Glossows Hub** | Central de conquistas, XP, estatísticas, versão, tempo de uso e créditos |
| 🏓 **Breakout** | Jogo de Breakout com fases |
| 🎞️ **GlossPlay** | Video Player com animações do Renanzinho e skins |
| 🎳 **Glossy Pong** | Pingue-pongue contra o computador ou um amigo |
| 📈 **Gerenciador de Tarefas** | Janelas abertas, finalizar tarefa e gráficos de CPU/memória (simulados) |
| 🛍️ **Market** | Loja para instalar e desinstalar apps e jogos |

### 🛍️ Apps do Glossows Market

Não vêm instalados. Baixe pelo **Market**:

| App | Descrição |
|---|---|
| 🕰️ **Relógio** | Relógio analógico com a data |
| ⏱️ **Cronômetro** | Cronômetro de bolso com pausa e reinício |
| 🔁 **Conversor** | Distância, peso e temperatura |
| 🎲 **Dados** | Rolagem de dois dados |
| 🃏 **Memória** | Jogo dos pares com recorde |
| ✅ **Lembretes** | Lista de tarefas salva no sistema |
| 🪩 **Pinball** | Mesa *Silicon Dreams* em CGI retrô |

A loja tem busca, categorias, avaliação por estrelas, tela de permissões e progresso de download. Jogos nativos, Paint, Player de Música e GlossPlay também podem ser desinstalados e reinstalados.

**Controles do Pinball:** `Z`, `←` ou `Shift` esquerdo (palheta esquerda) · `/`, `→` ou `Shift` direito (palheta direita) · `Espaço` ou `↓` (lançar) · `Enter` (reiniciar). Também funciona com mouse ou toque.

### 🔒 Jogos Secretos (via Doogly)

Acesse o **Doogly** e pesquise para desbloquear:

| Pesquisa | Jogo |
|---|---|
| `glossyware` | GlossyWare — microjogos caóticos |
| `dorfight` | DORFight — jogo de luta |
| `wackender` | Wackender — shooter espacial |
| `fire` | LCD Fire — mini-game simples |

---

## 🏆 Sistema de Conquistas

O Glossows XP possui **40+ conquistas** divididas em 5 raridades, cada uma concedendo XP ao jogador. O progresso é salvo automaticamente via `localStorage`.

| Raridade     | Cor     |
| ------------ | ------- |
| ⚪ Common     | Cinza   |
| 🟢 Uncommon  | Verde   |
| 🔵 Rare      | Azul    |
| 🟣 Epic      | Roxo    |
| 🟡 Legendary | Dourado |

---

## 🖼️ Papéis de Parede

Sete wallpapers disponíveis:

- **Holo** — gradiente escuro com bokeh holográfico
- **Vista** — recriação do clássico "Bliss" do Windows XP/Vista
- **Dark** — tema escuro com linhas vetoriais tecnológicas
- **Ubuntu** — paleta quente inspirada no Ubuntu
- **Binbows 7** — estilo Aero com esfera colorida do Windows 7
- **Creative**
- **Canada**

---

## ⚙️ Funcionalidades do Sistema

- **Tela de loading** com barra de progresso animada
- **Tela de bloqueio** com suporte a arraste (mouse e touch)
- **Menu Iniciar** com seletor de wallpaper, conta de usuário, sair, reiniciar e desligar
- **Busca no menu Iniciar** por apps instalados e arquivos salvos
- **Alt+Tab** (ou **Alt+Q**) para alternar entre janelas
- **Login** com nome, foto e senha opcional (a senha é apenas estética, não protege dados)
- **Ícones arrastáveis** organizados em grade
- **Menu do botão direito** na área de trabalho: organizar ícones, trocar papel de parede, abrir Arquivos e ligar/desligar sons
- **Sons do sistema** gerados via Web Audio
- **Central de notificações** na barra de tarefas, com avisos, conquistas e downloads
- **Janelas arrastáveis** com z-index dinâmico (foco ao clicar), minimizar e maximizar
- **Redimensionamento** pelas bordas e **encaixe** nas laterais da tela (arraste ao topo para maximizar)
- **Suporte a celular** em modo paisagem, com arraste por toque e toque duplo para maximizar
- **Barra de tarefas** com relógio em tempo real
- **Animação de desligamento** com tela de fade out
- **Persistência** de XP, conquistas, wallpaper, conta, arquivos, apps instalados, recordes e preferências via `localStorage`

---

## 🛠️ Tecnologias

- **HTML5** — estrutura e canvas
- **CSS3** — animações, efeitos skeuomórficos e wallpapers em CSS puro
- **JavaScript (ES6+)** — lógica do sistema e dos apps
- [**Tailwind CSS**](https://tailwindcss.com/) (CDN) — utilitários de layout
- [**Font Awesome 6**](https://fontawesome.com/) (CDN) — ícones

> Nenhuma dependência instalável. Zero build step. Abre no navegador e funciona.

---

## 📄 Licença

Projeto pessoal para fins criativos e de portfólio. Feito com 💙 por **Renan Studios**.
