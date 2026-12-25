        // --- SYSTEM STATE ---
        const apps = [
            { id: 'filemanager', name: 'Arquivos', icon: 'fa-folder-open', color: 'text-yellow-400' },
            { id: 'notepad', name: 'Bloco de Notas', icon: 'fa-sticky-note', color: 'text-blue-300' },
            { id: 'doogly', name: 'Doogly', icon: 'fa-bullseye', color: 'text-green-500' },
            { id: 'calc', name: 'Calculadora', icon: 'fa-calculator', color: 'text-gray-600' },
            { id: 'paint', name: 'Paint', icon: 'fa-palette', color: 'text-pink-500' },
            { id: 'cmd', name: 'CMD', icon: 'fa-terminal', color: 'text-black' },
            { id: 'snake', name: 'Cobrinha', icon: 'fa-worm', color: 'text-green-700' },
            { id: 'ttt', name: 'Jogo da Velha', icon: 'fa-times', color: 'text-blue-700' },
            { id: 'glossybird', name: 'Glossy Bird', icon: 'fa-dove', color: 'text-green-400' },
            { id: 'lou', name: 'Lou', icon: 'fa-poo', color: 'text-amber-700' },
            { id: 'settings', name: 'Configurações', icon: 'fa-cog', color: 'text-gray-400' },
            { id: 'mines', name: 'Campo Minado', icon: 'fa-bomb', color: 'text-gray-800' },
            { id: 'music', name: 'Player de Música', icon: 'fa-music', color: 'text-purple-500' },
            { id: 'tetris', name: 'Tetris', icon: 'fa-cubes', color: 'text-teal-300' },
            { id: 'hub', name: 'Glossows Hub', icon: 'fa-desktop', color: 'text-blue-600' },
            { id: 'breakout', name: 'Breakout', icon: 'fa-table-tennis-paddle-ball', color: 'text-cyan-400' },
            { id: 'glossplay', name: 'GlossPlay', icon: 'fa-film', color: 'text-sky-400' },
            { id: 'glosspong', name: 'Glossy Pong', icon: 'fa-bowling-ball', color: 'text-cyan-300' },
        ];
        const ACHIEVEMENTS = [

            // =========================
            // 🟢 COMMON
            // =========================
            { id: "first_boot", name: "Primeiro Rolê", desc: "Iniciou o Glossows XP pela primeira vez.", rarity: "common" },
            { id: "open_app", name: "Abridor Oficial", desc: "Abriu 5 aplicativos.", rarity: "common" },
            { id: "paint_artist", name: "Picasso do Pixel", desc: "Desenhou no Paint.", rarity: "common" },
            { id: "cmd_user", name: "Digitador das Sombras", desc: "Usou um comando no CMD.", rarity: "common" },
            { id: "lou_friend", name: "Parça do Lou", desc: "Interagiu com o Lou.", rarity: "common" },
            { id: "hub_visit", name: "Explorador do Hub", desc: "Visitou o Glossows Hub.", rarity: "common" },
            { id: "glossy_zero", name: "Crash de Primeira", desc: "Morreu sem fazer nenhum ponto.", rarity: "common" },
            { id: "gw_first", name: "Bug Iniciado", desc: "Jogou GlossyWare pela primeira vez.", rarity: "common" },
            { id: "wack_first", name: "Primeiro Voo Slime", desc: "Jogou Wackender pela primeira vez.", rarity: "common" },
            { id: "dorf_first_win", name: "Primeiro K.O.", desc: "Venceu uma luta no DORFight.", rarity: "common" },
            { id: "break_first", name: "Quebra-Tijolo Iniciado", desc: "Jogou Breakout pela primeira vez.", rarity: "common" },
            { id: "fire_first", name: "Bombeiro de Plantão", desc: "Jogou LCD Fire pela primeira vez.", rarity: "common" },

            // =========================
            // 🔵 UNCOMMON
            // =========================
            { id: "snake_10", name: "Ninja da Cobrinha", desc: "Fez 10 pontos na Cobrinha.", rarity: "uncommon" },
            { id: "music_time", name: "Modo Vibe ON", desc: "Escutou uma música.", rarity: "uncommon" },
            { id: "ttt_win", name: "Mente de Titânio", desc: "Ganhou no Jogo da Velha.", rarity: "uncommon" },
            { id: "wallpaper", name: "Mestre do Setup", desc: "Mudou o papel de parede.", rarity: "uncommon" },
            { id: "skins", name: "Estilo Desbloqueado", desc: "Mudou skin do Music Player.", rarity: "uncommon" },
            { id: "calc_master", name: "Cérebro 2.0", desc: "Fez 10 cálculos.", rarity: "uncommon" },
            { id: "glossy_almost", name: "99% de Glória", desc: "Morreu com 9 pontos no Glossy Bird.", rarity: "uncommon" },
            { id: "break_50", name: "Demolidor Digital", desc: "Fez 50 pontos no Breakout.", rarity: "uncommon" },

            // =========================
            // 🟣 RARE
            // =========================
            { id: "tetris_100", name: "Rei dos Blocos", desc: "Fez 100 pontos no Tetris.", rarity: "rare" },
            { id: "tetris_500", name: "Stack Supremo", desc: "Fez 500 pontos no Tetris.", rarity: "rare" },
            { id: "mines_win", name: "Caçador de Bombas", desc: "Venceu o Campo Minado.", rarity: "rare" },
            { id: "uptime_10", name: "Sem Logout", desc: "Ficou 10 minutos no sistema.", rarity: "rare" },
            { id: "open_10", name: "Spawn de Janelas", desc: "Abriu 10 janelas.", rarity: "rare" },
            { id: "game_addict", name: "XP Overload", desc: "Jogou 3 jogos diferentes.", rarity: "rare" },
            { id: "glossy_10", name: "Pássaro Pro", desc: "Fez 10 pontos no Glossy Bird.", rarity: "rare" },
            { id: "gw_10", name: "Caos Controlado", desc: "Fez 10 pontos no GlossyWare.", rarity: "rare" },
            { id: "gw_no_fail", name: "Reflexo de Kernel", desc: "Venceu 5 microjogos seguidos sem errar.", rarity: "rare" },
            { id: "wack_1000", name: "Caçador Espacial", desc: "Fez 1000 pontos no Wackender.", rarity: "rare" },
            { id: "dorf_combo_5", name: "Combo Brutal", desc: "Fez um combo de 5 golpes.", rarity: "rare" },
            { id: "break_200", name: "Destruidor de Blocos", desc: "Fez 200 pontos no Breakout.", rarity: "rare" },
            { id: "fire_10", name: "Resgate em Série", desc: "Salvou 10 pessoas no LCD Fire.", rarity: "rare" },

            // =========================
            // 🟡 EPIC
            // =========================
            { id: "tetris_4_lines", name: "TETRA MONSTRO", desc: "Eliminou 4 linhas de uma vez (Tetris!).", rarity: "epic" },
            { id: "uptime_30", name: "Raiz do Sistema", desc: "Ficou 30 minutos no sistema.", rarity: "epic" },
            { id: "night_user", name: "Modo Madrugada", desc: "Usou o sistema após 00:00.", rarity: "epic" },
            { id: "glossy_30", name: "Lenda dos Céus", desc: "Fez 30 pontos no Glossy Bird.", rarity: "epic" },
            { id: "gw_25", name: "Mestre do MicroCaos", desc: "Fez mais de 25 pontos no GlossyWare.", rarity: "epic" },
            { id: "wack_no_bomb", name: "Raiz do Laser", desc: "Terminou uma partida sem usar Smart Bomb.", rarity: "epic" },
            { id: "dorf_perfect", name: "Vitória Perfeita", desc: "Venceu uma luta perder vida.", rarity: "epic" },
            { id: "break_level5", name: "Veterano do Arcade", desc: "Chegou na fase 5 do Breakout.", rarity: "epic" },
            { id: "fire_25", name: "Herói do Trampolim", desc: "Salvou 25 pessoas no LCD Fire.", rarity: "epic" },

            // =========================
            // 🔴 LEGENDARY
            // =========================
            { id: "tetris_20_lines", name: "Arquiteto do Caos", desc: "Eliminou 20 linhas no total.", rarity: "legendary" },
            { id: "all_unlock", name: "Lenda Viva do XP", desc: "Desbloqueou 10 conquistas.", rarity: "legendary" },
            { id: "gw_survivor", name: "Sistema Instável", desc: "Terminou o jogo com 1 vida restante.", rarity: "legendary" },
            { id: "break_no_miss", name: "Reflexo de Titânio", desc: "Terminou uma fase sem perder nenhuma bola.", rarity: "legendary" },
            { id: "break_master", name: "Mestre do Breakout", desc: "Fez 500 pontos no Breakout.", rarity: "legendary" },
            { id: "fire_no_miss", name: "Zero Baixas", desc: "Chegou a 10 pontos sem nenhuma falha.", rarity: "legendary" },
            { id: "dorf_heavy_10", name: "Punhos de Ferro", desc: "Acertou 10 ataques pesados em uma luta.", rarity: "legendary" }

        ];
        const taskbarApps = document.getElementById('taskbar-apps');
        const windowState = {};
        const paintState = {};
        const tttGames = {};

        let zIndexCounter = 100;
        let unlockedAchievements = new Set();
        let glossowsStartTime = Date.now();
        let glossowsXP = 0;
        let glossowsAchievements = [];
        let wallpaperIndex = 0;
        let calcCount = 0;
        let gamesPlayed = new Set();
        const wallpapers = ['bg-default', 'bg-vista', 'bg-dark', 'bg-ubuntu', 'bg-binbows7', 'bg-creative', 'bg-canada'];

        const STORAGE_KEY = "glossows_xp_save";

        // --- LOADING SCREEN ---
        (function () {
            const screen = document.getElementById('loadingScreen');
            const bar = document.getElementById('loadingBar');
            const lockscreen = document.getElementById('lockscreen');

            // Esconde a lockscreen até o loading terminar


            let progress = 0;
            const steps = [8, 15, 28, 40, 55, 68, 79, 88, 95, 100];
            let stepIndex = 0;

            function advance() {
                if (stepIndex >= steps.length) return;

                progress = steps[stepIndex++];
                bar.style.width = progress + '%';

                if (progress < 100) {
                    const delay = 180 + Math.random() * 280;
                    setTimeout(advance, delay);
                } else {
                    // Pequena pausa no 100% antes de sair
                    setTimeout(() => {
                        screen.style.opacity = '0';
                        setTimeout(() => {
                            screen.style.display = 'none';
                            lockscreen.style.display = 'flex';

                            // Toca o som de startup ao fim do carregamento
                            const startupSound = new Audio('audio/startup.mp3');
                            startupSound.play().catch(() => { });
                        }, 800);
                    }, 600);
                }
            }

            // Começa após um frame para garantir render
            requestAnimationFrame(() => setTimeout(advance, 300));
        })();

        function saveProgress() {
            const data = {
                unlocked: Array.from(unlockedAchievements),
                xp: glossowsXP,
                wallpaper: wallpaperIndex
            };

            localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        }

        function loadProgress() {
            const data = JSON.parse(localStorage.getItem(STORAGE_KEY));

            if (!data) return;

            unlockedAchievements = new Set(data.unlocked || []);
            glossowsXP = data.xp || 0;

            if (data.wallpaper !== undefined) {
                setWallpaper(data.wallpaper);
            }

            // Reconstrói lista textual do Hub
            glossowsAchievements = [];

            unlockedAchievements.forEach(id => {
                const ach = ACHIEVEMENTS.find(a => a.id === id);
                if (ach) glossowsAchievements.push(ach.name);
            });
        }

        window.addEventListener("load", () => {
            loadProgress();
            unlockAchievement("first_boot");
        });

        window.addEventListener("load", () => {
            const hour = new Date().getHours();
            if (hour >= 0 && hour < 5) {
                unlockAchievement("night_user");
            }
        });


        // --- CLOCK & DATE ---
        function updateClock() {
            const now = new Date();
            const timeStr = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
            const dateStr = now.toLocaleDateString('pt-BR');
            const fullDateStr = now.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });

            document.getElementById('task-time').innerText = timeStr;
            document.getElementById('task-date').innerText = dateStr;
            document.getElementById('lock-time').innerText = timeStr;
            document.getElementById('lock-date').innerText = fullDateStr;
        }
        setInterval(updateClock, 1000);
        setInterval(() => {
            const minutes = Math.floor((Date.now() - glossowsStartTime) / 60000);

            if (minutes >= 10) unlockAchievement("uptime_10");
            if (minutes >= 30) unlockAchievement("uptime_30");

            const hour = new Date().getHours();
            if (hour >= 0 && hour < 5) unlockAchievement("night_user");

        }, 60000);
        updateClock();

        // --- LOCK SCREEN LOGIC ---
        const lockscreen = document.getElementById('lockscreen');
        const lockGlass = document.querySelector('.lock-glass');

        let startY = 0;
        let currentY = 0;
        let dragging = false;

        // 1. Mantido: Função que valida a distância e executa a animação de desbloqueio
        const handleUnlock = (finalY) => {
            const draggedUpDistance = startY - finalY;

            // 🔥 Agora exige 75% da altura da tela
            const screenThreshold = window.innerHeight * 0.75;

            // Combina as duas lógicas antigas: checa se subiu > 100px ou > 75% da tela
            if (draggedUpDistance > 100 || Math.abs(currentY) > screenThreshold) {
                lockscreen.style.transform = 'translateY(-100%)';
                lockscreen.style.opacity = '0';

                setTimeout(() => {
                    lockscreen.style.display = 'none';

                    // Reseta os estilos caso a tela de bloqueio seja reativada depois
                    lockscreen.style.transform = '';
                    lockscreen.style.opacity = '';
                }, 500);

                return true; // Desbloqueado com sucesso
            }

            return false; // Não arrastou o suficiente
        };

        // 2. Mantido: Inicia o arraste
        function startDragLock(y) {
            dragging = true;
            startY = y;
            currentY = 0; // Reseta a posição

            lockscreen.style.transition = 'none'; // Remove a transição para seguir o dedo instantaneamente
            if (lockGlass) lockGlass.classList.add('pressed'); // Segurança caso lockGlass não exista
        }

        // 3. Mantido: Movimenta a tela
        function moveDragLock(y) {
            if (!dragging) return;

            // Math.min(0, ...) garante que o usuário só consiga arrastar para CIMA (valores negativos)
            currentY = Math.min(0, y - startY);
            lockscreen.style.transform = `translateY(${currentY}px)`;
        }

        // 4. Mantido: Finaliza o arraste
        function endDragLock() {
            if (!dragging) return;
            dragging = false;

            // Devolve a transição suave para a animação
            lockscreen.style.transition = 'transform 0.45s cubic-bezier(.25,.8,.25,1), opacity 0.4s';
            if (lockGlass) lockGlass.classList.remove('pressed');

            // Recria a posição final (Y inicial + o quanto arrastou)
            const finalY = startY + currentY;

            // Usa a função handleUnlock para checar se deve desbloquear
            const unlocked = handleUnlock(finalY);

            // Se não arrastou o suficiente para desbloquear, faz a tela "quicar" de volta para baixo
            if (!unlocked) {
                lockscreen.style.transform = 'translateY(0)';
            }
        }

        // --- EVENT LISTENERS ---

        // Eventos de Mouse
        lockscreen.addEventListener('mousedown', e => startDragLock(e.clientY));
        // Colocar o 'mousemove' e 'mouseup' no 'window' impede bugs se o mouse sair da área do lockscreen rápido demais
        window.addEventListener('mousemove', e => moveDragLock(e.clientY));
        window.addEventListener('mouseup', endDragLock);

        // Eventos de Touch (Celular)
        lockscreen.addEventListener('touchstart', e => startDragLock(e.touches[0].clientY), { passive: true });
        window.addEventListener('touchmove', e => moveDragLock(e.touches[0].clientY), { passive: true });
        window.addEventListener('touchend', endDragLock);

        function handleDooglySearch() {
            const value = document.getElementById("doogly-search").value.trim().toLowerCase();
            if (value === "glossyware") {
                openGlossyWare();
            } else if (value === "dorfight") {
                openDORFight();
            } else if (value === "wackender") {
                openWackender();
            } else if (value === "fire") {
                openLCDFire();
            }
        }

        function handleDooglyLucky() {
            const value = document.getElementById("doogly-search").value.trim().toLowerCase();
            // Estou com sorte: redireciona direto para o primeiro resultado
            if (value === "glossyware") {
                openGlossyWare();
            } else if (value === "dorfight") {
                openDORFight();
            } else if (value === "wackender") {
                openWackender();
            } else if (value === "fire") {
                openLCDFire();
            }
        }

        function focusDooglySearch() {
            const input = document.getElementById("doogly-search");
            if (input) input.focus();
        }

        function openDORFight() {
            const container = document.getElementById("doogly-content") || document.body;

            const oldStyle = document.getElementById("dorf-style");
            if (oldStyle) oldStyle.remove();

            const style = document.createElement("style");
            style.id = "dorf-style";
            style.innerHTML = `
                                                @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@500;900&family=Montserrat:wght@300;700&display=swap');

                                                .dorf-font { font-family: 'Orbitron', sans-serif; }
                                                .dorf-body { font-family: 'Montserrat', sans-serif; }

                                                .dorf-bg {
                                                    background: radial-gradient(circle at 50% 10%, #fff3e0 0%, #ffcc80 20%, #ff8800 60%, #e65100 100%);
                                                    overflow: hidden;
                                                    position: relative;
                                                }

                                                /* Glossy Overlay Effect */
                                                .dorf-bg::before {
                                                    content: "";
                                                    position: absolute;
                                                    top: 0; left: 0; right: 0; height: 40%;
                                                    background: linear-gradient(to bottom, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 100%);
                                                    pointer-events: none;
                                                }

                                                /* Glass Morphism Premium */
                                                .dorf-glass {
                                                    background: linear-gradient(135deg, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.1) 100%);
                                                    backdrop-filter: blur(20px);
                                                    border: 2px solid rgba(255, 255, 255, 0.6);
                                                    box-shadow:
                                                        0 20px 50px rgba(0,0,0,0.15),
                                                        inset 0 0 20px rgba(255,255,255,0.3);
                                                    border-radius: 30px;
                                                }

                                                /* Botão Ultra Glossy */
                                                .dorf-btn {
                                                    position: relative;
                                                    background: linear-gradient(to bottom, #ff9800 0%, #ef6c00 100%);
                                                    border: 2px solid #fff;
                                                    padding: 15px 40px;
                                                    color: white;
                                                    font-weight: 900;
                                                    border-radius: 50px;
                                                    cursor: pointer;
                                                    box-shadow: 0 10px 20px rgba(230, 81, 0, 0.4);
                                                    transition: all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                                                    text-transform: uppercase;
                                                    overflow: hidden;
                                                }

                                                .dorf-btn::after {
                                                    content: "";
                                                    position: absolute;
                                                    top: 2px; left: 10%; right: 10%; height: 40%;
                                                    background: linear-gradient(to bottom, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 100%);
                                                    border-radius: 20px;
                                                }

                                                .dorf-btn:hover {
                                                    transform: scale(1.05) translateY(-5px);
                                                    box-shadow: 0 15px 30px rgba(230, 81, 0, 0.6);
                                                    filter: brightness(1.1);
                                                }

                                                /* HUD Bars */
                                                .hud-container {
                                                    display: flex;
                                                    flex-direction: column;
                                                    gap: 5px;
                                                }

                                                .hud-bar {
                                                    height: 30px;
                                                    background: rgba(0,0,0,0.2);
                                                    border-radius: 15px;
                                                    border: 2px solid rgba(255,255,255,0.7);
                                                    overflow: hidden;
                                                    position: relative;
                                                    box-shadow: inset 0 2px 10px rgba(0,0,0,0.3);
                                                }

                                                .health-fill {
                                                    height: 100%;
                                                    background: linear-gradient(to bottom, #fff 0%, #ffcc00 20%, #ff6600 100%);
                                                    transition: width 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
                                                }

                                                #dorf-canvas {
                                                    background: transparent;
                                                    border-radius: 20px;
                                                    box-shadow: 0 30px 60px rgba(0,0,0,0.3);
                                                }
`;
            document.head.appendChild(style);

            container.innerHTML = `
                                                <div class="w-full h-full dorf-bg flex items-center justify-center relative p-4 overflow-hidden">
                                                    <div id="dorf-particles-bg" class="absolute inset-0 pointer-events-none"></div>
                                                    <div id="dorf-main-ui" class="z-10 w-full max-w-5xl h-full flex flex-col items-center justify-center"></div>
                                                </div>
`;

            dorfShowTitle();
        }

        let dorfState = {
            screen: "title",
            particles: [],
            shake: 0,
            hitstop: 0,
            timer: 0,
            player: null,
            cpu: null
        };

        const CHARS = [
            { name: "ÓRBITA", kind: "rings", color: "#FF9A00", secondary: "#D9360B", type: "Equilíbrio", power: 1 },
            { name: "RETÍCULA", kind: "dots", color: "#FFC400", secondary: "#E85500", type: "Peso", power: 1.5 },
            { name: "FLUXO", kind: "ribbon", color: "#FF7A00", secondary: "#B81D00", type: "Velocidade", power: 0.8 }
        ];

        // Lutadores: entidades feitas dos próprios elementos DORFic
        function dorfDrawCreature(ctx, o) {
            const { kind, t, ext = 0, heavy = false, color, deep } = o;
            const R = Math.PI * 2, reach = ext * (heavy ? 105 : 75);
            const dot = (x, y, r, fill) => { ctx.fillStyle = fill; ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, R); ctx.fill(); };
            const core = (x, y, r) => {
                const g = ctx.createRadialGradient(x, y, 1, x, y, r * 2);
                g.addColorStop(0, '#fff'); g.addColorStop(.45, '#fff6c8'); g.addColorStop(.6, color); g.addColorStop(1, 'rgba(255,140,0,0)');
                dot(x, y, r * 2, g);
                dot(x + 6, y - 2, r * .28, deep);   // "olho": mostra para onde olha
            };
            // sombra no chão
            ctx.fillStyle = 'rgba(90,20,0,.28)';
            ctx.beginPath(); ctx.ellipse(0, 0, 50, 8, 0, 0, R); ctx.fill();
            const y = -82 + Math.sin(t * 3) * 5;
            ctx.lineCap = 'round';
            if (kind === 'rings') {           // ÓRBITA: anéis partidos em torno de um sol
                [[58, 11, .9], [43, 8, -1.5], [30, 5, 2.4]].forEach(([r, w, v], i) => {
                    for (let k = 0; k < 3 - (i === 2); k++) {
                        const a = t * v + k * R / (3 - (i === 2));
                        ctx.strokeStyle = '#fff'; ctx.lineWidth = w + 5;
                        ctx.beginPath(); ctx.arc(0, y, r, a, a + 1.5); ctx.stroke();
                        ctx.strokeStyle = i === 1 ? color : deep; ctx.lineWidth = w;
                        ctx.beginPath(); ctx.arc(0, y, r, a, a + 1.5); ctx.stroke();
                    }
                });
                core(0, y, 16);
                // o golpe dispara um anel à frente
                const hx = 52 + reach;
                ctx.strokeStyle = deep; ctx.lineWidth = heavy && ext ? 10 : 6;
                ctx.beginPath(); ctx.arc(hx, y + 8, 13 + ext * (heavy ? 14 : 6), 0, R); ctx.stroke();
                dot(hx, y + 8, 6, '#fff');
            } else if (kind === 'dots') {     // RETÍCULA: enxame de pontos de meio-tom
                for (let i = 1; i < 90; i++) {
                    const a = i * 2.39996 + t * .5, d = Math.sqrt(i) * 7.2;
                    let x = Math.cos(a) * d * .95, py = y + Math.sin(a) * d * 1.1;
                    const size = 9 - d * .1 + Math.sin(t * 4 + i) * .8;
                    if (x > 24 && Math.abs(py - y) < 28) x += reach * (x / 68);   // o punho se estica
                    dot(x, py, size + 1.6, '#fff');
                    dot(x, py, size, i % 3 ? deep : color);
                }
                core(0, y - 6, 15);
            } else {                          // FLUXO: fitas de luz entrelaçadas
                const ribbon = (phase, width, fill) => {
                    ctx.strokeStyle = fill; ctx.lineWidth = width;
                    ctx.beginPath();
                    ctx.moveTo(-58, y + 62 + Math.sin(t * 4 + phase) * 10);
                    ctx.bezierCurveTo(40, y + 58, -62, y + Math.sin(t * 3 + phase) * 26, 4, y - 28);
                    ctx.bezierCurveTo(40, y - 62 + Math.cos(t * 3 + phase) * 16, 30, y - 6, 48 + reach, y + 4 + Math.sin(phase) * 9 * (1 - ext));
                    ctx.stroke();
                };
                [[0, 24, '#fff'], [0, 17, deep], [1.6, 13, '#fff'], [1.6, 9, color], [3.4, 6, deep], [4.6, 3, '#ffd21f']]
                    .forEach(a => ribbon(...a));
                core(4, y - 28, 14);
                dot(48 + reach, y + 4, 8 + ext * (heavy ? 9 : 4), '#fff');
                dot(48 + reach, y + 4, 4 + ext * 4, color);
            }
        }

        function dorfShowTitle() {
            const ui = document.getElementById("dorf-main-ui");

            // Injetando estilos específicos para o visual Glossy/DORFic e animações
            const styleId = "dorf-title-styles";
            if (!document.getElementById(styleId)) {
                const styleSheet = document.createElement("style");
                styleSheet.id = styleId;
                styleSheet.innerText = `
                                                        @keyframes dorf-float {
                                                            0%, 100% { transform: translateY(0) rotate(0deg); opacity: 0.2; }
                                                            50% { transform: translateY(-20px) rotate(10deg); opacity: 0.5; }
                                                        }
                                                        @keyframes dorf-intro {
                                                            0% { opacity: 0; transform: scale(1.2) translateY(30px); filter: blur(10px); }
                                                            100% { opacity: 1; transform: scale(1) translateY(0); filter: blur(0); }
                                                        }
                                                        @keyframes dorf-shimmer {
                                                            0% { background-position: -200% 0; }
                                                            100% { background-position: 200% 0; }
                                                        }
                                                        .dorf-hex-bg {
                                                            position: absolute; top: 0; left: 0; width: 100%; height: 100%;
                                                            background: radial-gradient(circle at center, #ff9800, #e65100, #3e2723);
                                                            overflow: hidden; z-index: -1;
                                                        }
                                                        .dorf-hexagon {
                                                            position: absolute; fill: rgba(255, 255, 255, 0.1);
                                                            animation: dorf-float 8s infinite ease-in-out;
                                                        }
                                                        .dorf-title-gloss {
                                                            background: linear-gradient(180deg, #ffffff 30%, #ffcc80 50%, #ff9800 55%, #e65100 100%);
                                                            -webkit-background-clip: text;
                                                            -webkit-text-fill-color: transparent;
                                                            filter: drop-shadow(0 0 15px rgba(255, 152, 0, 0.6));
                                                        }
                                                        .dorf-btn-glossy {
                                                            background: linear-gradient(180deg, #ffb74d 0%, #f57c00 50%, #e65100 51%, #bf360c 100%);
                                                            border: 2px solid #fff;
                                                            box-shadow: 0 4px 15px rgba(0,0,0,0.4), inset 0 2px 2px rgba(255,255,255,0.5);
                                                            transition: all 0.2s;
                                                            text-transform: uppercase;
                                                            font-weight: 900;
                                                            color: white;
                                                            text-shadow: 0 2px 4px rgba(0,0,0,0.5);
                                                        }
                                                        .dorf-btn-glossy:hover {
                                                            transform: scale(1.05);
                                                            filter: brightness(1.2);
                                                            box-shadow: 0 0 25px rgba(255, 152, 0, 0.8), inset 0 2px 2px rgba(255,255,255,0.7);
                                                        }
                                                    `;
                document.head.appendChild(styleSheet);
            }

            // Criando o fundo de hexágonos
            let hexHtml = '';
            for (let i = 0; i < 15; i++) {
                const size = Math.random() * 100 + 50;
                const left = Math.random() * 100;
                const top = Math.random() * 100;
                const delay = Math.random() * 5;
                hexHtml += `
                                                        <svg class="dorf-hexagon" style="width:${size}px; left:${left}%; top:${top}%; animation-delay:${delay}s" viewBox="0 0 100 100">
                                                            <polygon points="50,1 95,25 95,75 50,99 5,75 5,25" />
                                                        </svg>`;
            }

            ui.innerHTML = `
                <div class="dorf-screen">
                    <div class="dorf-logo">DOR<span>Fight</span></div>
                    <div class="dorf-tag">ARENA 05 // LUZ DO DIA</div>
                    <button class="dorf-go" onclick="dorfShowSelect()">JOGAR</button>
                </div>
            `;
        }

        function dorfShowSelect() {
            const ui = document.getElementById("dorf-main-ui");
            ui.innerHTML = `
                <div class="dorf-screen">
                    <div class="dorf-tag">SELECIONE SUA ENTIDADE</div>
                    <div class="dorf-cards">
                        ${CHARS.map((c, i) => `
                            <button class="dorf-card" onclick="dorfStartGame(${i})">
                                <small>DF-0${i + 1}</small><canvas width="190" height="170"></canvas>
                                <b>${c.name}</b><span>${c.type}</span>
                                <progress max="1.5" value="${c.power}" title="Força"></progress>
                            </button>`).join('')}
                    </div>
                    <button class="dorf-back" onclick="dorfShowTitle()">VOLTAR</button>
                </div>
            `;
            ui.querySelectorAll('.dorf-card canvas').forEach((cv, i) => {
                const g = cv.getContext('2d'), c = CHARS[i];
                const tick = () => {
                    if (!cv.isConnected) return;
                    g.clearRect(0, 0, cv.width, cv.height);
                    g.save(); g.translate(85, 160);
                    dorfDrawCreature(g, { kind: c.kind, color: c.color, deep: c.secondary, t: performance.now() / 1000 });
                    g.restore();
                    requestAnimationFrame(tick);
                };
                tick();
            });
        }

        function dorfStartGame(charIndex) {
            dorfState.screen = "fight";
            const ui = document.getElementById("dorf-main-ui");

            // Gerando hexágonos de fundo para consistência
            let hexHtml = '';
            for (let i = 0; i < 8; i++) {
                const size = Math.random() * 80 + 40;
                const left = Math.random() * 100;
                const top = Math.random() * 100;
                hexHtml += `<svg class="dorf-hexagon" style="width:${size}px; left:${left}%; top:${top}%; opacity: 0.1" viewBox="0 0 100 100"><polygon points="50,1 95,25 95,75 50,99 5,75 5,25" /></svg>`;
            }

            ui.innerHTML = `
                <div class="dorf-fight">
                    <div class="dorf-hud"><div class="dorf-hp p1"><div><b>${CHARS[charIndex].name}</b><span id="p1-percent">100%</span></div><div class="dorf-track"><div id="hp-player" class="dorf-health-fill" style="width: 100%"></div></div></div><em>VS</em><div class="dorf-hp p2"><div><b>${CHARS[(charIndex + 1) % CHARS.length].name}</b><span id="p2-percent">100%</span></div><div class="dorf-track"><div id="hp-cpu" class="dorf-health-fill" style="width: 100%"></div></div></div></div>
                    <div class="dorf-stage"><canvas id="dorf-canvas" width="900" height="480"></canvas></div>
                </div>
            `;
            initGameLogic(charIndex);
        }

        function initGameLogic(charIndex) {
            const canvas = document.getElementById("dorf-canvas");
            const ctx = canvas.getContext("2d");

            const FLOOR_Y = 380;
            const GRAVITY = 0.85;
            const JUMP_FORCE = -18;

            // ── Estado global da luta ────────────────────────────────────────────────
            let gameOver = false;
            let winner = null;   // 'player' | 'cpu'
            let koFlash = 0;      // frames do flash branco no K.O.
            let heavyHits = 0;
            let playerTookDamage = false;

            dorfState.particles = dorfState.particles || [];
            dorfState.hitstop = 0;
            dorfState.shake = 0;

            // ── Fábrica de entidade ──────────────────────────────────────────────────
            function makeEntity(x, side, charObj) {
                return {
                    x, y: FLOOR_Y, vx: 0, vy: 0,
                    w: 75, h: 145,
                    health: 100, maxHealth: 100,
                    side,
                    char: charObj,
                    state: 'idle',
                    attackTimer: 0, attackType: null,
                    isStunned: 0, isBlocking: false,
                    combo: 0, comboTimer: 0,
                    hitLanded: false,   // evita double-hit no mesmo swing
                };
            }

            dorfState.player = makeEntity(150, 1, CHARS[charIndex]);
            dorfState.cpu = makeEntity(675, -1, CHARS[(charIndex + 1) % CHARS.length]);

            // ── Input ────────────────────────────────────────────────────────────────
            const keys = {};
            const pressed = {};    // detecta borda de subida (keydown único)

            window.onkeydown = e => {
                if (!keys[e.code]) pressed[e.code] = true;
                keys[e.code] = true;
                // Previne scroll da página
                if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(e.code))
                    e.preventDefault();
            };
            window.onkeyup = e => { keys[e.code] = false; };

            // Clique no botão de restart desenhado no canvas
            canvas.addEventListener('click', function onCanvasClick(e) {
                if (!gameOver) return;
                const rect = canvas.getBoundingClientRect();
                const mx = (e.clientX - rect.left) * (canvas.width / rect.width);
                const my = (e.clientY - rect.top) * (canvas.height / rect.height);
                const bx = canvas.width / 2 - 110;
                const by = canvas.height / 2 + 70;
                if (mx > bx && mx < bx + 220 && my > by && my < by + 48) {
                    canvas.removeEventListener('click', onCanvasClick);
                    if (window.dorfShowTitle) dorfShowTitle();
                }
            });

            // ── IA do CPU ────────────────────────────────────────────────────────────
            const ai = {
                phase: 'approach',  // approach | pressure | retreat | bait
                timer: 0,
                reactionDelay: 0,
                aggro: 0.55 + Math.random() * 0.35,     // 0.55–0.90
                skill: 0.40 + Math.random() * 0.45,     // quão bem bloqueia
            };

            function updateCPU() {
                const c = dorfState.cpu;
                const p = dorfState.player;
                if (c.isStunned > 0 || c.state === 'attack') return;

                c.side = p.x > c.x ? 1 : -1;

                const dist = Math.abs((c.x + c.w / 2) - (p.x + p.w / 2));
                const onGround = c.y >= FLOOR_Y;

                // -- Reação defensiva ao ataque do jogador --
                if (ai.reactionDelay > 0) { ai.reactionDelay--; return; }

                if (p.state === 'attack' && dist < 140 && onGround) {
                    if (Math.random() < ai.skill) {
                        c.isBlocking = true;
                        c.vx *= 0.2;
                        c.state = 'idle';
                        return;
                    }
                    // Dash para fora do alcance
                    if (Math.random() < ai.aggro * 0.3) {
                        c.vx = -c.side * 6;
                        c.state = 'move';
                        return;
                    }
                }
                c.isBlocking = false;

                // -- Troca de fase --
                ai.timer--;
                if (ai.timer <= 0) {
                    const r = Math.random();
                    if (dist > 220) ai.phase = 'approach';
                    else if (dist < 55) ai.phase = r < 0.55 ? 'retreat' : 'pressure';
                    else {
                        if (r < ai.aggro * 0.55) ai.phase = 'pressure';
                        else if (r < 0.72) ai.phase = 'approach';
                        else ai.phase = 'bait';
                    }
                    ai.timer = 18 + Math.random() * 30;
                    ai.reactionDelay = Math.floor(Math.random() * 7 + 2);
                    return;
                }

                switch (ai.phase) {
                    case 'approach':
                        if (dist > 90) { c.vx = c.side * 5; c.state = 'move'; }
                        else ai.phase = 'pressure';
                        break;

                    case 'pressure':
                        c.vx *= 0.6; c.state = 'idle';
                        // Ataque
                        if (dist < 120 && Math.random() < ai.aggro * 0.09) {
                            c.state = 'attack';
                            c.attackType = Math.random() < ai.aggro ? 'light' : 'heavy';
                            c.attackTimer = 0;
                            c.hitLanded = false;
                            ai.timer = 25;
                        }
                        // Salto ofensivo
                        if (onGround && dist < 180 && Math.random() < 0.012)
                            c.vy = JUMP_FORCE;
                        break;

                    case 'retreat':
                        c.vx = -c.side * 4.5; c.state = 'move';
                        if (onGround && Math.random() < 0.018) c.vy = JUMP_FORCE;
                        break;

                    case 'bait':
                        // Anda devagar para provocar, depois contra-ataca
                        c.vx = c.side * 1.5; c.state = 'move';
                        if (p.state === 'attack' && dist < 150) {
                            ai.phase = 'pressure';
                            ai.timer = 10;
                        }
                        break;
                }
            }

            // ── Partículas ───────────────────────────────────────────────────────────
            function spawnParticles(x, y, color, count, spread = 18) {
                for (let i = 0; i < count; i++) {
                    dorfState.particles.push({
                        x, y,
                        vx: (Math.random() - 0.5) * spread,
                        vy: (Math.random() - 0.5) * spread - 4,
                        life: 1,
                        size: Math.random() * 5 + 2,
                        color,
                    });
                }
            }

            // ── Colisão de ataque ────────────────────────────────────────────────────
            function checkAttack(attacker, target) {
                // Só processa no frame exato de impacto e uma vez por swing
                const impactFrame = attacker.attackType === 'heavy' ? 12 : 6;
                if (attacker.state !== 'attack') return;
                if (attacker.attackTimer !== impactFrame) return;
                if (attacker.hitLanded) return;

                // Hitbox do ataque
                const range = attacker.attackType === 'heavy' ? 95 : 68;
                const hbX = attacker.side === 1
                    ? attacker.x + attacker.w
                    : attacker.x - range;
                const hbY = attacker.y - 140;
                const hbH = 130;

                // Hitbox do alvo (caixa mais forgiving que o sprite)
                const tLeft = target.x + 8;
                const tRight = target.x + target.w - 8;
                const tTop = target.y - 140;

                const hit = hbX < tRight && hbX + range > tLeft &&
                    hbY < target.y && hbY + hbH > tTop;
                if (!hit) return;

                attacker.hitLanded = true;

                if (attacker === dorfState.player && attacker.attackType === 'heavy') {
                    heavyHits++;
                    if (heavyHits >= 10) {
                        unlockAchievement("dorf_heavy_10");
                    }
                }

                const baseDmg = attacker.attackType === 'heavy' ? 13 : 5;
                const power = attacker.char.power || 1;
                const kbX = attacker.side * (attacker.attackType === 'heavy' ? 16 : 8);
                const kbY = attacker.attackType === 'heavy' ? -10 : -3;

                if (target.isBlocking) {
                    // Chip damage + faísca
                    target.health -= baseDmg * power * 0.08;
                    target.vx = kbX * 0.35;
                    dorfState.shake = 3;
                    spawnParticles(target.x + target.w / 2, target.y - 80, "#b0e0ff", 7, 10);
                } else {
                    // Sistema de combo
                    attacker.comboTimer = 95;
                    attacker.combo++;
                    const comboMult = 1 + Math.min(attacker.combo - 1, 5) * 0.08;

                    target.health -= baseDmg * power * comboMult;
                    if (target === dorfState.player) {
                        playerTookDamage = true;
                    }
                    target.vx = kbX;
                    target.vy = kbY;
                    target.isStunned = attacker.attackType === 'heavy' ? 20 : 10;
                    target.state = 'idle';
                    target.isBlocking = false;

                    dorfState.hitstop = attacker.attackType === 'heavy' ? 7 : 3;
                    dorfState.shake = attacker.attackType === 'heavy' ? 15 : 5;

                    const hitX = attacker.side === 1 ? target.x + 10 : target.x + target.w - 10;
                    spawnParticles(hitX, target.y - 75, attacker.char.secondary || "#fff",
                        attacker.attackType === 'heavy' ? 28 : 14);

                    // Flash branco no K.O.
                    if (target.health <= 0) koFlash = 20;
                }

                updateHUD();
            }

            // ── HUD ──────────────────────────────────────────────────────────────────
            function updateHUD() {
                const p1Hp = Math.max(0, dorfState.player.health);
                const p2Hp = Math.max(0, dorfState.cpu.health);

                ["hp-player", "hp-cpu"].forEach((id, i) => {
                    const el = document.getElementById(id);
                    if (el) el.style.width = (i === 0 ? p1Hp : p2Hp) + "%";
                });

                const tp1 = document.getElementById("p1-percent");
                const tp2 = document.getElementById("p2-percent");
                if (tp1) tp1.innerText = Math.ceil(p1Hp) + "%";
                if (tp2) tp2.innerText = Math.ceil(p2Hp) + "%";

                if (!gameOver && (p1Hp <= 0 || p2Hp <= 0)) {
                    gameOver = true;
                    winner = p1Hp <= 0 ? 'cpu' : 'player';
                    if (winner === 'player') {
                        unlockAchievement("dorf_first_win");

                        if (!playerTookDamage) {
                            unlockAchievement("dorf_perfect");
                        }
                    }
                    dorfState.screen = "over";
                }
            }

            // ── Update principal ─────────────────────────────────────────────────────
            function update() {
                if (gameOver) return;

                // Hitstop — congela tudo
                if (dorfState.hitstop > 0) { dorfState.hitstop--; return; }

                const p = dorfState.player;
                const c = dorfState.cpu;

                // Timers de combo
                [p, c].forEach(e => {
                    if (e.comboTimer > 0) e.comboTimer--;
                    else e.combo = 0;
                });

                if (p.combo >= 5) {
                    unlockAchievement("dorf_combo_5");
                }

                // Stun
                [p, c].forEach(e => { if (e.isStunned > 0) e.isStunned--; });

                // Entrada do jogador
                if (p.isStunned <= 0 && p.state !== 'attack') {
                    p.isBlocking = keys["ArrowDown"] && p.y >= FLOOR_Y;

                    if (!p.isBlocking) {
                        if (keys["ArrowRight"]) { p.vx = 7; p.side = 1; p.state = 'move'; }
                        else if (keys["ArrowLeft"]) { p.vx = -7; p.side = -1; p.state = 'move'; }
                        else { p.vx *= 0.75; p.state = 'idle'; }

                        // Pulo (ArrowUp ou Space)
                        if ((pressed["ArrowUp"] || pressed["Space"]) && p.y >= FLOOR_Y)
                            p.vy = JUMP_FORCE;

                        // Ataque leve (Z)
                        if (pressed["KeyZ"]) {
                            p.state = 'attack'; p.attackType = 'light';
                            p.attackTimer = 0; p.hitLanded = false;
                        }
                        // Ataque pesado (X)
                        if (pressed["KeyX"]) {
                            p.state = 'attack'; p.attackType = 'heavy';
                            p.attackTimer = 0; p.hitLanded = false;
                        }
                    } else {
                        p.vx *= 0.35; p.state = 'idle';
                    }
                } else if (p.isStunned > 0) {
                    p.isBlocking = false;
                }

                // IA do CPU
                updateCPU();

                // Física
                [p, c].forEach(e => {
                    e.vy += GRAVITY;
                    e.x += e.vx;
                    e.y += e.vy;

                    // Chão
                    if (e.y >= FLOOR_Y) { e.y = FLOOR_Y; e.vy = 0; }

                    // Paredes da arena
                    e.x = Math.max(10, Math.min(canvas.width - e.w - 10, e.x));

                    // Ciclo de ataque
                    if (e.state === 'attack') {
                        e.attackTimer++;
                        const dur = e.attackType === 'heavy' ? 32 : 18;
                        if (e.attackTimer >= dur) { e.state = 'idle'; e.attackTimer = 0; }
                    }

                    // Atrito no chão
                    if (e.y >= FLOOR_Y && e.state !== 'move') e.vx *= 0.78;
                });

                // Separação de corpos sobrepostos
                const overlap = (p.x + p.w) - c.x;
                if (overlap > 0 && p.x < c.x) {
                    const push = overlap * 0.25;
                    p.x -= push; c.x += push;
                }

                checkAttack(p, c);
                checkAttack(c, p);

                // Decay do shake
                if (dorfState.shake > 0) dorfState.shake *= 0.80;

                // Partículas
                dorfState.particles.forEach(pt => {
                    pt.x += pt.vx; pt.y += pt.vy;
                    pt.vy += 0.4; pt.vx *= 0.94;
                    pt.life -= 0.032;
                });
                dorfState.particles = dorfState.particles.filter(pt => pt.life > 0);

                // Limpa bordas de tecla no fim do frame
                for (const k in pressed) delete pressed[k];
            }

            // ── Tela de Game Over (canvas) ────────────────────────────────────────────
            function drawGameOver() {
                const cx = canvas.width / 2;
                const cy = canvas.height / 2;
                const isWin = winner === 'player';

                // Overlay escuro
                ctx.fillStyle = "rgba(0,0,0,0.78)";
                ctx.fillRect(0, 0, canvas.width, canvas.height);

                // Glow central
                const glow = ctx.createRadialGradient(cx, cy - 30, 5, cx, cy - 30, 240);
                glow.addColorStop(0, isWin ? "rgba(56,189,248,0.25)" : "rgba(239,68,68,0.25)");
                glow.addColorStop(1, "rgba(0,0,0,0)");
                ctx.fillStyle = glow;
                ctx.fillRect(0, 0, canvas.width, canvas.height);

                ctx.save();
                ctx.textAlign = "center";

                // "K.O."
                ctx.font = "bold 88px monospace";
                ctx.lineWidth = 10;
                ctx.strokeStyle = "#000";
                ctx.strokeText("K.O.", cx, cy - 30);
                ctx.fillStyle = isWin ? "#38bdf8" : "#ef4444";
                ctx.shadowBlur = 30;
                ctx.shadowColor = ctx.fillStyle;
                ctx.fillText("K.O.", cx, cy - 30);
                ctx.shadowBlur = 0;

                // Mensagem de resultado
                ctx.font = "bold 26px monospace";
                ctx.fillStyle = "#fff";
                ctx.shadowBlur = 12;
                ctx.shadowColor = isWin ? "#38bdf8" : "#ef4444";
                ctx.fillText(isWin ? "✦ VOCÊ VENCEU! ✦" : "✦ CPU VENCEU! ✦", cx, cy + 30);
                ctx.shadowBlur = 0;

                // Sub-texto
                ctx.font = "14px monospace";
                ctx.fillStyle = "rgba(255,255,255,0.55)";
                ctx.fillText(isWin ? "Adversário eliminado" : "Tente novamente!", cx, cy + 58);

                // Botão Jogar Novamente
                const bw = 220, bh = 48;
                const bx = cx - bw / 2, by = cy + 78;

                ctx.fillStyle = "rgba(255,255,255,0.12)";
                ctx.strokeStyle = "rgba(255,255,255,0.45)";
                ctx.lineWidth = 1.5;
                ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 8); ctx.fill(); ctx.stroke();

                ctx.font = "bold 15px monospace";
                ctx.fillStyle = "#fff";
                ctx.letterSpacing = "2px";
                ctx.fillText("JOGAR NOVAMENTE", cx, by + 30);
                ctx.letterSpacing = "0px";

                ctx.restore();
            }

            // ── Contador de combo na tela ─────────────────────────────────────────────
            function drawCombo(entity, isPlayer) {
                if (entity.combo < 2 || entity.comboTimer <= 0) return;
                const x = isPlayer ? 90 : canvas.width - 90;
                const alpha = Math.min(1, entity.comboTimer / 40);
                const scale = 1 + Math.max(0, (95 - entity.comboTimer) / 95) * 0.5;

                ctx.save();
                ctx.globalAlpha = alpha;
                ctx.textAlign = "center";
                ctx.translate(x, 90);
                ctx.scale(scale, scale);

                ctx.font = `bold ${30 + entity.combo * 2}px monospace`;
                ctx.fillStyle = "#f59e0b";
                ctx.shadowBlur = 20; ctx.shadowColor = "#f59e0b";
                ctx.fillText(`${entity.combo}✕ COMBO`, 0, 0);
                ctx.shadowBlur = 0;

                ctx.font = "12px monospace";
                ctx.fillStyle = "rgba(255,255,255,0.8)";
                ctx.fillText("COMBO", 0, 18);
                ctx.restore();
            }

            // ── drawEntity (sem alteração visual) ────────────────────────────────────
            const dorfArt = new Image();
            dorfArt.src = (getComputedStyle(document.querySelector('.dorf-bg')).backgroundImage.match(/url\("?(.*?)"?\)/) || [])[1] || '';

            function drawEntity(e) {
                const atk = e.state === 'attack' ? e.attackTimer : 0;
                if (atk > (e.prevAtk || 0)) e.atkMax = atk;
                e.prevAtk = atk;
                ctx.save();
                const jitter = e.isStunned > 0 ? (Math.random() - .5) * 10 : 0;
                ctx.translate(e.x + e.w / 2 + jitter, e.y);
                ctx.scale(e.side === -1 ? -1 : 1, 1);
                dorfDrawCreature(ctx, { kind: e.char.kind, color: e.char.color, deep: e.char.secondary, t: performance.now() / 1000,
                    ext: atk ? Math.sin(Math.PI * Math.min(1, 1 - atk / (e.atkMax + 1))) : 0, heavy: e.attackType === 'heavy' });
                if (e.isBlocking) {
                    ctx.strokeStyle = '#fff'; ctx.lineWidth = 7;
                    ctx.beginPath(); ctx.arc(0, -80, 76, -1.1, 1.1); ctx.stroke();
                    ctx.strokeStyle = '#D9360B'; ctx.lineWidth = 2; ctx.stroke();
                }
                ctx.restore();
            }

            // ── Loop de renderização ─────────────────────────────────────────────────
            function draw() {
                if (dorfState.screen !== "fight" && dorfState.screen !== "over") return;

                ctx.clearRect(0, 0, canvas.width, canvas.height);
                if (dorfArt.complete && dorfArt.naturalWidth) ctx.drawImage(dorfArt, 0, 0, canvas.width, canvas.height);

                // Flash branco do K.O.
                if (koFlash > 0) {
                    ctx.fillStyle = `rgba(255,255,255,${koFlash / 20})`;
                    ctx.fillRect(0, 0, canvas.width, canvas.height);
                    koFlash--;
                }

                ctx.save();
                if (dorfState.shake > 1) {
                    ctx.translate(
                        (Math.random() - 0.5) * dorfState.shake,
                        (Math.random() - 0.5) * dorfState.shake
                    );
                }

                // Piso
                const floorGrad = ctx.createLinearGradient(0, FLOOR_Y, 0, canvas.height);
                floorGrad.addColorStop(0, "rgba(255,255,255,0.4)");
                floorGrad.addColorStop(1, "rgba(255,255,255,0.1)");
                ctx.fillStyle = floorGrad;
                ctx.fillRect(0, FLOOR_Y, canvas.width, 100);
                ctx.strokeStyle = "rgba(255,255,255,0.8)"; ctx.lineWidth = 4;
                ctx.beginPath(); ctx.moveTo(0, FLOOR_Y); ctx.lineTo(canvas.width, FLOOR_Y); ctx.stroke();

                drawEntity(dorfState.player);
                drawEntity(dorfState.cpu);

                // Partículas
                dorfState.particles.forEach(pt => {
                    ctx.globalAlpha = pt.life;
                    ctx.fillStyle = pt.color;
                    ctx.shadowBlur = 8; ctx.shadowColor = pt.color;
                    ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2); ctx.fill();
                });
                ctx.shadowBlur = 0; ctx.globalAlpha = 1;
                ctx.restore();

                // Combo (fora do shake)
                drawCombo(dorfState.player, true);
                drawCombo(dorfState.cpu, false);

                if (gameOver) drawGameOver();

                if (!gameOver) update();

                requestAnimationFrame(draw);
            }

            draw();
        }


        function openGlossyWare() {
            const container = document.getElementById("doogly-content");

            // Remove estilos antigos se existirem
            const oldStyle = document.getElementById("gw-style");
            if (oldStyle) oldStyle.remove();

            const style = document.createElement("style");
            style.id = "gw-style";
            style.innerHTML = `
@import url('https://fonts.googleapis.com/css2?family=Archivo+Black&display=swap');

.gw-font {
                                                font-family: 'Archivo Black', sans-serif;
                                                letter-spacing: -1px;
}

@keyframes gw-shake {
                                                0% { transform: translate(3px, 3px) rotate(0deg); }
                                                25% { transform: translate(-3px, -3px) rotate(-2deg); }
                                                50% { transform: translate(-4px, 1px) rotate(2deg); }
                                                75% { transform: translate(4px, 3px) rotate(0deg); }
                                                100% { transform: translate(2px, -3px) rotate(-2deg); }
}

@keyframes gw-pop {
                                                0% { transform: scale(0.6) rotate(-3deg); opacity: 0; }
                                                70% { transform: scale(1.15) rotate(2deg); opacity: 1; }
                                                100% { transform: scale(1) rotate(0deg); opacity: 1; }
}

@keyframes gw-slam {
                                                0% { transform: scale(1.3); }
                                                100% { transform: scale(1); }
}

.animate-gw-shake { animation: gw-shake 0.12s infinite; }
.animate-gw-pop { animation: gw-pop 0.25s ease-out forwards; }
.animate-gw-slam { animation: gw-slam 0.15s ease-out; }

.bg-grid {
                                                background-color: #ffffff;
                                                background-image: linear-gradient(#000 2px, transparent 2px),
                                                                  linear-gradient(90deg, #000 2px, transparent 2px);
                                                background-size: 40px 40px;
}

.life-bolt {
                                                width: 24px;
                                                height: 34px;
                                                background: #ffe600;
                                                clip-path: polygon(45% 0%, 100% 0%, 60% 45%, 100% 45%, 10% 100%, 40% 55%, 0% 55%);
                                                border: 3px solid #000;
                                                box-shadow: 4px 4px 0 #000;
}
.life-bolt.lost {
                                                background: #555;
                                                opacity: 0.4;
                                                box-shadow: none;
}

.gw-brutal-btn {
                                                background: #ff0077;
                                                color: white;
                                                border: 6px solid #000;
                                                box-shadow: 10px 10px 0 #000;
                                                transition: all 0.08s ease;
}
.gw-brutal-btn:hover {
                                                transform: translate(4px,4px);
                                                box-shadow: 6px 6px 0 #000;
}
.gw-brutal-btn:active {
                                                transform: translate(10px,10px);
                                                box-shadow: none;
}

.gw-hard-shadow {
                                                box-shadow: 16px 16px 0 #000;
}

#gw-timer-bar {
                                                transition: width 0.1s linear;
}
`;

            document.head.appendChild(style);

            container.innerHTML = `
<div id="gw-wrapper" class="w-full h-full bg-[#111] flex items-center justify-center p-6 select-none gw-font">

                                                <div id="gw-frame"
                                                    class="relative w-full max-w-md aspect-[3/4] bg-[#ffea00] border-[12px] border-black gw-hard-shadow overflow-hidden flex flex-col animate-gw-slam">

                                                    <!-- TOP BAR -->
                                                    <div class="h-24 bg-black flex justify-between items-center px-6 border-b-[8px] border-black z-50">
                                                        <div id="gw-lives-container" class="flex gap-3"></div>
                                                        <div id="gw-score"
                                                            class="text-[#ffea00] text-5xl italic tracking-tighter">
                                                            00
                                                        </div>
                                                    </div>

                                                    <!-- SCREEN -->
                                                    <div id="gw-screen"
                                                        class="flex-1 relative flex flex-col items-center justify-center bg-grid overflow-hidden">

                                                        <div id="gw-menu" class="flex flex-col items-center animate-gw-pop">
                            <span class="gw-sticker">MICROJOGOS!</span>
                            <h1 class="gw-title"><span>GLOSSY</span><span>WARE</span></h1>
                            <button onclick="gwStartGame()" class="gw-brutal-btn">JOGAR</button>
                            <div class="gw-chips"><span>APERTE</span><span>SOME</span><span>PARE</span><span>CORTE</span></div>
                            <div class="gw-best">RECORDE: ${localStorage.getItem('glossows_hi_gw') || 0}</div>
                        </div>
                    </div>
                    <div class="gw-ticker"><span>PENSE RÁPIDO ✦ 4 VIDAS ✦ FICA CADA VEZ MAIS RÁPIDO ✦ PENSE RÁPIDO ✦ 4 VIDAS ✦ FICA CADA VEZ MAIS RÁPIDO ✦</span></div>

                    <!-- TIMER -->
                                                    <div class="h-12 bg-black border-t-[8px] border-black relative z-50 overflow-hidden">
                                                        <div id="gw-timer-bar"
                                                            class="h-full bg-[#ff3c00] w-full"
                                                            style="box-shadow: inset -8px 0 0 #000;">
                                                        </div>

                                                        <div class="absolute inset-0 flex items-center px-4">
                                                            <span class="text-white text-xs font-bold tracking-widest">
                                                                TEMPO
                                                            </span>
                                                        </div>
                                                    </div>

                                                    <!-- OVERLAY -->
                                                    <div id="gw-overlay-msg"
                                                        class="absolute inset-0 z-[60] flex items-center justify-center hidden bg-black/60 pointer-events-none">

                                                        <div id="gw-msg-text"
                                                            class="text-8xl text-white italic text-center p-6"
                                                            style="text-shadow: 12px 12px 0 #000;">
                                                        </div>

                                                    </div>

                                                </div>
</div>
`;
        }

        // ESTADO GLOBAL
        let gwState = { lives: 4, score: 0, streak: 0, level: 0, gameActive: false, last: '' };
        const gwTimers = new Set();
        let gwFrame = 0;

        function gwAfter(ms, fn) {
            const id = setTimeout(() => { gwTimers.delete(id); if (document.getElementById('gw-screen')) fn(); }, ms);
            gwTimers.add(id);
        }
        // um único loop por vez, baseado em tempo (mesma velocidade em qualquer monitor)
        function gwLoop(fn) {
            let last = performance.now();
            const tick = now => {
                if (!gwState.gameActive || !document.getElementById('gw-screen')) return;
                const dt = Math.min(.05, Math.max(0, now - last) / 1000);
                last = now;
                fn(dt);
                if (gwState.gameActive) gwFrame = requestAnimationFrame(tick);
            };
            gwFrame = requestAnimationFrame(tick);
        }
        function gwClearTimeouts() {
            gwTimers.forEach(clearTimeout);
            gwTimers.clear();
            cancelAnimationFrame(gwFrame);
        }

        const gwRand = n => Math.random() * n | 0;
        const gwShuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = gwRand(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
        function gwEl(parent, cls, text) {
            const el = document.createElement('div');
            el.className = cls;
            if (text !== undefined) el.textContent = text;
            parent.appendChild(el);
            return el;
        }
        const gwTap = (el, fn) => el.onpointerdown = e => { e.preventDefault(); fn(); };
        const GW_COLORS = [['ROSA', '#ff4d9d'], ['AZUL', '#4d7cff'], ['VERDE', '#17b978'], ['LARANJA', '#ff7a1a']];

        // cada jogo recebe a área e o nível; "tick" roda a cada quadro
        const gwGames = [
            { id: 'click', msg: 'APERTE!', hint: 'Acerte o botão antes que ele fuja', time: 4200, play(box, lv) {
                let left = 3 + Math.min(lv, 3);
                const btn = gwEl(box, 'gw-target', left);
                const move = () => { btn.style.left = 8 + gwRand(58) + '%'; btn.style.top = 8 + gwRand(62) + '%'; };
                move();
                gwTap(btn, () => { if (--left <= 0) return gwWinLevel(); btn.textContent = left; move(); });
            } },
            { id: 'math', msg: 'CALCULE!', hint: 'Escolha o resultado certo', time: 4200, play(box, lv) {
                const a = 2 + gwRand(8 + lv * 3), b = 1 + gwRand(8 + lv * 2), minus = lv > 1 && Math.random() < .5 && a >= b;
                const ans = minus ? a - b : a + b;
                gwEl(box, 'gw-big', `${a} ${minus ? '−' : '+'} ${b}`);
                const row = gwEl(box, 'gw-row');
                gwShuffle([ans, ans + 1, ans + 2, ans ? ans - 1 : ans + 3]).forEach(v =>
                    gwTap(gwEl(row, 'gw-opt', v), () => v === ans ? gwWinLevel() : gwFailLevel()));
            } },
            { id: 'stop', msg: 'PARE!', hint: 'Toque com a agulha no verde', time: 4500, play(box, lv) {
                const width = Math.max(14, 28 - lv * 3), start = 15 + gwRand(70 - width);
                const track = gwEl(box, 'gw-track');
                Object.assign(gwEl(track, 'gw-zone').style, { left: start + '%', width: width + '%' });
                const needle = gwEl(track, 'gw-needle');
                let pos = 0, dir = 1;
                gwTap(box, () => pos >= start - 2 && pos <= start + width + 2 ? gwWinLevel() : gwFailLevel());
                return dt => {
                    pos += dir * (75 + lv * 18) * dt;
                    if (pos > 100 || pos < 0) { dir *= -1; pos = Math.max(0, Math.min(100, pos)); }
                    needle.style.left = pos + '%';
                };
            } },
            { id: 'shave', msg: 'CORTE!', hint: 'Passe o dedo ou o mouse nos fios', time: 4200, play(box, lv) {
                let left = 6 + Math.min(lv, 4);
                const head = gwEl(box, 'gw-head');
                for (let i = left; i > 0; i--) gwEl(head, 'gw-hair').style.rotate = gwRand(30) - 15 + 'deg';
                const cut = e => {
                    const hit = document.elementFromPoint(e.clientX, e.clientY);
                    if (!hit?.classList.contains('gw-hair') || hit.classList.contains('cut')) return;
                    hit.classList.add('cut');
                    if (--left === 0) gwWinLevel();
                };
                box.style.touchAction = 'none';
                box.onpointermove = box.onpointerdown = e => { box.releasePointerCapture?.(e.pointerId); cut(e); };
            } },
            { id: 'color', msg: 'COR!', hint: 'Toque na cor da TINTA, não no nome', time: 4200, play(box) {
                const [ink, word] = gwShuffle([...GW_COLORS]);
                gwEl(box, 'gw-big', word[0]).style.color = ink[1];
                const row = gwEl(box, 'gw-row');
                gwShuffle([...GW_COLORS]).forEach(c => {
                    const b = gwEl(row, 'gw-swatch');
                    b.style.background = c[1];
                    b.title = c[0];
                    gwTap(b, () => c === ink ? gwWinLevel() : gwFailLevel());
                });
            } },
            { id: 'order', msg: 'ORDEM!', hint: 'Toque do menor para o maior', time: 4800, play(box, lv) {
                const total = 4 + Math.min(lv, 3);
                let next = 1;
                const row = gwEl(box, 'gw-row');
                gwShuffle(Array.from({ length: total }, (_, i) => i + 1)).forEach(n => {
                    const b = gwEl(row, 'gw-opt', n);
                    gwTap(b, () => {
                        if (n !== next) return gwFailLevel();
                        b.classList.add('done');
                        if (next++ === total) gwWinLevel();
                    });
                });
            } },
            { id: 'dodge', msg: 'DESVIE!', hint: 'Mova o quadrado e sobreviva', time: 4000, survive: true, play(box, lv) {
                const field = gwEl(box, 'gw-field'), me = gwEl(field, 'gw-me'), rocks = [];
                let x = 50, wait = .3;
                field.onpointermove = field.onpointerdown = e => {
                    const r = field.getBoundingClientRect();
                    x = Math.max(6, Math.min(94, (e.clientX - r.left) / r.width * 100));
                    me.style.left = x + '%';
                };
                return dt => {
                    if ((wait -= dt) <= 0) {
                        wait = Math.max(.3, .55 - lv * .05);
                        const el = gwEl(field, 'gw-rock'), rx = Math.random() < .5 ? x : 8 + gwRand(84);
                        el.style.left = rx + '%';
                        rocks.push({ el, x: rx, y: -10 });
                    }
                    for (const rock of rocks) {
                        rock.y += (70 + lv * 12) * dt;
                        rock.el.style.top = rock.y + '%';
                        if (rock.y > 76 && rock.y < 94 && Math.abs(rock.x - x) < 11) return gwFailLevel();
                    }
                };
            } }
        ];

        // LÓGICA CORE
        function gwUpdateUI() {
            const container = document.getElementById('gw-lives-container');
            container.innerHTML = '';
            for (let i = 0; i < 4; i++) gwEl(container, `life-bolt ${i >= gwState.lives ? 'lost' : ''}`);
            document.getElementById('gw-score').textContent = String(gwState.score).padStart(2, '0');
        }
        function gwMessage(title, sub, kind) {
            const overlay = document.getElementById('gw-overlay-msg'), text = document.getElementById('gw-msg-text');
            overlay.classList.remove('hidden');
            text.className = 'animate-gw-pop gw-msg-' + kind;
            text.textContent = title;
            if (sub) gwEl(text, 'gw-sub', sub);
        }
        function gwStartGame() {
            gwClearTimeouts();
            unlockAchievement('gw_first');
            Object.assign(gwState, { lives: 4, score: 0, streak: 0, level: 0, gameActive: false, last: '' });
            window._gwCleaner = () => { gwState.gameActive = false; gwClearTimeouts(); };
            document.getElementById('gw-screen').innerHTML = '';
            gwUpdateUI();
            gwNextLevel();
        }
        function gwNextLevel() {
            gwState.gameActive = false;
            gwClearTimeouts();
            document.getElementById('gw-frame').classList.remove('animate-gw-shake');
            const overlay = document.getElementById('gw-overlay-msg');
            if (gwState.lives <= 0) { overlay.classList.add('hidden'); return gwGameOver(); }
            const level = Math.floor(gwState.score / 4);
            if (level > gwState.level) {
                gwState.level = level;
                gwMessage('MAIS RÁPIDO!', 'Nível ' + (level + 1), 'level');
                return gwAfter(1100, gwNextLevel);
            }
            const pool = gwGames.filter(g => g.id !== gwState.last);
            const game = pool[gwRand(pool.length)];
            gwState.last = game.id;
            const screen = document.getElementById('gw-screen');
            screen.innerHTML = '';
            gwMessage(game.msg, game.hint, 'go');
            gwAfter(Math.max(650, 1100 - level * 100), () => {
                overlay.classList.add('hidden');
                gwState.gameActive = true;
                const box = gwEl(screen, 'gw-play');
                const tick = game.play(box, level);
                const total = game.time * Math.max(.55, 1 - level * .09) / 1000;
                const bar = document.getElementById('gw-timer-bar');
                bar.style.transition = 'none';
                let left = total;
                gwLoop(dt => {
                    left -= dt;
                    bar.style.width = Math.max(0, left / total * 100) + '%';
                    tick?.(dt);
                    if (left <= 0 && gwState.gameActive) game.survive ? gwWinLevel() : gwFailLevel();
                });
            });
        }
        function gwEndLevel(won) {
            if (!gwState.gameActive) return false;
            gwState.gameActive = false;
            gwClearTimeouts();
            const box = document.querySelector('#gw-screen .gw-play');
            if (box) box.style.pointerEvents = 'none';
            return true;
        }
        function gwWinLevel() {
            if (!gwEndLevel()) return;
            gwState.score++;
            if (++gwState.streak === 5) unlockAchievement('gw_no_fail');
            if (gwState.score === 10) unlockAchievement('gw_10');
            if (gwState.score === 26) unlockAchievement('gw_25');
            gwUpdateUI();
            gwMessage('BOA!', gwState.streak > 1 ? 'Sequência x' + gwState.streak : '', 'win');
            const overlay = document.getElementById('gw-overlay-msg');
            for (let i = 0; i < 18; i++) {
                const bit = gwEl(overlay, 'gw-bit');
                bit.style.background = GW_COLORS[i % 4][1];
                bit.style.setProperty('--x', gwRand(300) - 150 + 'px');
                bit.style.setProperty('--y', gwRand(300) - 150 + 'px');
                setTimeout(() => bit.remove(), 600);
            }
            gwAfter(700, gwNextLevel);
        }
        function gwFailLevel() {
            if (!gwEndLevel()) return;
            gwState.streak = 0;
            if (gwState.lives === 1) unlockAchievement('gw_survivor');
            gwState.lives--;
            gwUpdateUI();
            document.getElementById('gw-frame').classList.add('animate-gw-shake');
            gwMessage('ERROU!', gwState.lives ? 'Vidas: ' + gwState.lives : '', 'fail');
            gwAfter(900, gwNextLevel);
        }

        function gwGameOver() {
            const screen = document.getElementById("gw-screen");
            if (gwState.lives === 0 && gwState.score > 0) {
                if (gwState.lives + 1 === 1) {
                    unlockAchievement("gw_survivor");
                }
            }
            const best = Math.max(gwState.score, +localStorage.getItem('glossows_hi_gw') || 0);
            localStorage.setItem('glossows_hi_gw', best);
            screen.innerHTML = `
                <div class="gw-over animate-gw-pop">
                    <h2>FIM DE<br>JOGO</h2>
                    <div class="gw-card"><small>PONTOS</small><b>${gwState.score}</b></div>
                    <div class="gw-best">RECORDE: ${best}</div>
                    <button onclick="gwStartGame()" class="gw-brutal-btn">DE NOVO</button>
                </div>
            `;
        }

function openLCDFire() {
    const container = document.getElementById("doogly-content");
    document.getElementById("fire-style")?.remove();
    const style = document.createElement("style");
    style.id = "fire-style";
    style.innerHTML = `
#fire-wrapper{width:100%;height:100%;display:flex;align-items:center;justify-content:center;padding:10px;background:repeating-linear-gradient(93deg,#4a2c17 0 9px,#57351d 9px 15px,#412512 15px 27px);user-select:none;touch-action:none;font-family:Arial,Helvetica,sans-serif}
.lcd-case{width:100%;max-width:880px;padding:12px;border-radius:26px;background:linear-gradient(#2c6c8c,#123a52);box-shadow:inset 0 2px 2px rgba(255,255,255,.45),inset 0 -4px 8px rgba(0,0,0,.5),0 14px 30px rgba(0,0,0,.65)}
.lcd-face{display:grid;grid-template-columns:1fr 4.6fr 1.15fr;gap:12px;padding:14px;border-radius:16px;background:repeating-linear-gradient(0deg,rgba(255,255,255,.18) 0 1px,transparent 1px 3px),linear-gradient(150deg,#f3ead2,#d5c8a6 55%,#eee3c6);box-shadow:inset 0 1px 2px #fff,inset 0 -2px 4px rgba(0,0,0,.25);color:#222}
.lcd-side{display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:8px;text-align:center;font-size:11px;font-weight:bold}
.lcd-logo{background:#fff;border:2px solid #222;border-radius:8px;padding:4px 8px;font:900 15px/1 'Arial Black',Arial,sans-serif}.lcd-logo small{display:block;font:bold 9px Arial;margin-top:3px}
.lcd-red{display:block;width:58px;height:58px;margin:0 auto 6px;border-radius:50%;cursor:pointer;border:6px solid #173f57;background:radial-gradient(circle at 35% 28%,#ff8a92,#e01e3c 45%,#97091f);box-shadow:0 4px 0 #0b2233,0 7px 8px rgba(0,0,0,.45),inset 0 1px 2px rgba(255,255,255,.5)}
.lcd-pill{display:block;width:44px;height:24px;margin:0 auto 3px;border-radius:14px;cursor:pointer;border:4px solid #173f57;background:linear-gradient(#fff,#9b9fa3);box-shadow:0 3px 0 #0b2233}
.lcd-red:active,.lcd-pill:active{transform:translateY(3px);box-shadow:0 1px 0 #0b2233}
.lcd-label{display:flex;align-items:center;gap:8px;font-size:14px;letter-spacing:1px}.lcd-label::before,.lcd-label::after{content:"";flex:1;height:2px;background:#222}
.lcd-bezel{margin:5px 0;padding:9px;border-radius:14px;background:#173f57;box-shadow:inset 0 3px 6px rgba(0,0,0,.6),0 1px 0 #fff}
#fire-canvas{display:block;width:100%;aspect-ratio:8/5;border-radius:5px;box-shadow:inset 0 0 10px #000}
`;
    document.head.appendChild(style);
    container.innerHTML = `
<div id="fire-wrapper"><div class="lcd-case"><div class="lcd-face">
  <div class="lcd-side"><div class="lcd-logo">GLOSS<br>&amp; CLOCK<small>Renan Studios</small></div>
    <div><button class="lcd-red" id="fire-btn-left" aria-label="Esquerda"></button>&#9664; LEFT</div></div>
  <div><div class="lcd-label">FIRE</div>
    <div class="lcd-bezel"><canvas id="fire-canvas" width="640" height="400"></canvas></div>
    <div class="lcd-label">WIDE SCREEN</div></div>
  <div class="lcd-side"><div><button class="lcd-pill" id="fire-a"></button>GAME A</div>
    <div><button class="lcd-pill" id="fire-b"></button>GAME B</div>
    <div><button class="lcd-pill" id="fire-time"></button>TIME</div>
    <div><button class="lcd-red" id="fire-btn-right" aria-label="Direita"></button>RIGHT &#9654;</div></div>
</div></div></div>`;
    initLCDFireLogic();
}

function initLCDFireLogic() {
    const canvas = document.getElementById('fire-canvas');
    const ctx = canvas.getContext('2d');
    const W = 640, H = 400, INK = '#161b14';

    let fState = 'TIME', fMode = 'A';
    let fScore = 0, fMisses = 0, fTrampPos = 1, fJumpers = [];
    let fTickInt = 600, fLastTick = 0, fAnimId = null, fPauseTicks = 0;
    let fNoMiss = true, fFirstPlay = false;

    // ── Áudio: bipes de piezo ───────────────────────────────────
    let fAudioCtx;
    function fInitAudio() {
        if (!fAudioCtx) fAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (fAudioCtx.state === 'suspended') fAudioCtx.resume();
    }
    function fBeep(freq, dur, vol = 0.06) {
        if (!fAudioCtx || fAudioCtx.state === 'closed') return;
        const o = fAudioCtx.createOscillator(), g = fAudioCtx.createGain();
        o.type = 'square'; o.frequency.value = freq;
        g.gain.setValueAtTime(vol, fAudioCtx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, fAudioCtx.currentTime + dur);
        o.connect(g); g.connect(fAudioCtx.destination);
        o.start(); o.stop(fAudioCtx.currentTime + dur);
    }
    function fSound(t) {
        if (t === 'tick') fBeep(1900, 0.025, 0.03);
        if (t === 'bounce') fBeep(1300, 0.07);
        if (t === 'miss') fBeep(350, 0.6, 0.1);
        if (t === 'score') { fBeep(2100, 0.06); setTimeout(() => fBeep(2600, 0.08), 80); }
    }

    // ── Posições fixas dos segmentos ────────────────────────────
    const TX = [170, 310, 450];
    // [x, y, rotação em quartos de volta, quadro onde precisa da maca]
    const PATH = [
        [92, 96, 0], [112, 150, .5], [140, 222, 1], [170, 296, 1.5, 0],
        [200, 226, 2], [228, 166, 2.5], [268, 214, 3], [310, 296, 3.5, 1],
        [345, 220, 0], [376, 156, .5], [412, 214, 1], [450, 296, 1.5, 2],
        [490, 232, 2], [526, 272, 2.5]
    ].map(([x, y, rot, check = null]) => ({ x, y, rot: rot * Math.PI / 2, check }));
    const CHECK_X = { 3: TX[0], 7: TX[1], 11: TX[2] };

    // ── Segmentos de LCD (silhuetas pretas) ─────────────────────
    function stroke(pts, w = 4.5) {
        ctx.lineWidth = w; ctx.beginPath(); pts.forEach(p => ctx.lineTo(p[0], p[1])); ctx.stroke();
    }
    function dot(x, y, r) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); }

    function person(x, y, rot) {
        ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
        dot(0, -12, 7); stroke([[-2, -19], [3, -23]], 3);            // cabeça e topete
        stroke([[0, -5], [0, 6]], 8);
        stroke([[0, -3], [-10, -1], [-13, -11]]); stroke([[0, -3], [11, 0], [15, 9]]);
        stroke([[0, 6], [-9, 11], [-9, 21]]); stroke([[0, 6], [11, 9], [17, 3]]);
        ctx.restore();
    }
    function rescuer(x, dir) {
        ctx.save(); ctx.translate(x, 0); ctx.scale(dir, 1);
        dot(-2, 297, 9); ctx.fillRect(-11, 291, 24, 3); dot(8, 300, 3); // cabeça, capacete e nariz
        stroke([[-2, 308], [1, 328]], 10);
        stroke([[0, 312], [10, 320], [20, 316]], 5);
        stroke([[0, 328], [-9, 340], [-13, 353], [-6, 354]], 5.5);
        stroke([[0, 328], [9, 341], [9, 353], [17, 354]], 5.5);
        ctx.restore();
    }
    function tramp(i) {
        const x = TX[i];
        rescuer(x - 46, 1); rescuer(x + 46, -1);
        stroke([[x - 27, 316], [x + 27, 316]], 6);
        stroke([[x - 24, 319], [x, 324], [x + 24, 319]], 2.5);
    }
    function fallen(x) {
        person(x, 368, Math.PI / 2);
        [[-30, 356], [28, 354], [34, 370]].forEach(([dx, y]) => { stroke([[x + dx - 5, y], [x + dx + 5, y]], 2); stroke([[x + dx, y - 5], [x + dx, y + 5]], 2); });
    }

    // Dígitos de sete segmentos
    const SEG = ['abcdef', 'bc', 'abged', 'abgcd', 'fgbc', 'afgcd', 'afgedc', 'abc', 'abcdefg', 'abfgcd'];
    const BARS = { a: [2, 0, 14, 4], b: [15, 2, 4, 13], c: [15, 17, 4, 13], d: [2, 28, 14, 4], e: [-1, 17, 4, 13], f: [-1, 2, 4, 13], g: [2, 14, 14, 4] };
    function digit(n, x, y, ghostOnly) {
        ctx.save(); ctx.translate(x, y); ctx.transform(1, 0, -.1, 1, 0, 0);
        for (const k in BARS) if (ghostOnly || SEG[n]?.includes(k)) ctx.fillRect(...BARS[k]);
        ctx.restore();
    }
    function label(text, x, y, size = 15) {
        ctx.font = `bold ${size}px Arial`; ctx.textAlign = 'center'; ctx.fillText(text, x, y);
    }

    // ── Arte impressa colorida (não apaga) ──────────────────────
    function printed() {
        const block = (x, y, w, h, fill) => { ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.strokeRect(x, y, w, h); };
        // chão de lajotas
        ctx.strokeStyle = '#c4571f'; ctx.lineWidth = 3;
        stroke([[62, 356], [640, 356]], 3); stroke([[62, 378], [640, 378]], 3);
        for (let x = 90; x < 660; x += 56) stroke([[x, 356], [x - 26, 400]], 3);
        // prédio
        block(4, 62, 54, 338, '#b63a2c');
        for (let y = 76; y < 360; y += 58) { block(14, y, 34, 34, '#4a1914'); block(4, y + 36, 66, 9, '#d9573d'); }
        // fumaça e chamas
        ctx.fillStyle = '#d8567c'; ctx.strokeStyle = INK; ctx.lineWidth = 2.5;
        [[30, 52, 15], [50, 40, 17], [74, 44, 13], [90, 52, 9]].forEach(([x, y, r]) => { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.stroke(); });
        ctx.strokeStyle = '#c8233f';
        [[34, 30], [56, 18], [80, 24]].forEach(([x, y]) => stroke([[x, y], [x + 12, y - 12]], 4));
        // arbustos
        for (let x = 130; x < 490; x += 46) {
            ctx.strokeStyle = '#1f8a58';
            [-16, -9, 0, 9, 16].forEach(d => stroke([[x, 388], [x + d, 372 + Math.abs(d) / 3]], 3.5));
            block(x - 18, 386, 36, 9, '#a9521f');
        }
        // ambulância
        ctx.fillStyle = '#eef0ea'; ctx.strokeStyle = INK; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.roundRect(528, 270, 104, 80, [28, 14, 8, 8]); ctx.fill(); ctx.stroke();
        block(540, 286, 32, 24, '#8fc4cc'); block(580, 286, 40, 24, '#8fc4cc');
        ctx.fillStyle = '#cf1f3e'; ctx.fillRect(586, 318, 28, 10); ctx.fillRect(595, 309, 10, 28);
        ctx.beginPath(); ctx.arc(576, 268, 12, Math.PI, 0); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#2a2f2a'; [552, 608].forEach(x => { dot(x, 350, 15); ctx.fillStyle = '#aab0a8'; dot(x, 350, 6); ctx.fillStyle = '#2a2f2a'; });
    }

    // ── Render ──────────────────────────────────────────────────
    function segments(draw, on) {
        if (on) { ctx.save(); ctx.translate(3, 4); ctx.globalAlpha = .16; draw(); ctx.restore(); } // sombra do cristal
        ctx.globalAlpha = on ? .94 : .06; draw(); ctx.globalAlpha = 1;
    }
    const lcd = (draw, on) => { ctx.fillStyle = ctx.strokeStyle = INK; segments(draw, on); };

    function render() {
        const now = Date.now(), blink = now % 500 < 250, time = fState === 'TIME';
        const bg = ctx.createLinearGradient(0, 0, W, H);
        bg.addColorStop(0, '#c3cbb8'); bg.addColorStop(1, '#9ba690');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
        ctx.lineCap = ctx.lineJoin = 'round';
        printed();

        // fantasmas de todos os segmentos
        lcd(() => {
            [0, 1, 2].forEach(tramp);
            PATH.forEach(s => person(s.x, s.y, s.rot));
            TX.forEach(fallen);
            [0, 1, 2, 3].forEach(i => digit(8, 262 + i * 30, 22, true));
        }, false);

        const active = fJumpers.filter(j => !j.isAngel);
        const d = new Date(), h = d.getHours() % 12 || 12;
        const text = time ? `${h}`.padStart(2, ' ') + `${d.getMinutes()}`.padStart(2, '0') : `${fScore}`.padStart(4, ' ');
        lcd(() => {
            [...text].forEach((c, i) => c !== ' ' && digit(+c, 262 + i * 30, 22));
            if (time) {
                if (blink) { ctx.fillRect(319, 30, 4, 4); ctx.fillRect(319, 42, 4, 4); }
                label(d.getHours() < 12 ? 'AM' : 'PM', 232, 36);
                const step = Math.floor(now / 600) % PATH.length;    // demonstração
                person(PATH[step].x, PATH[step].y, PATH[step].rot);
                tramp(Math.min(2, Math.max(0, Math.floor((step - 1) / 4))));
                return;
            }
            if (fState !== 'PAUSED_MISS' || blink) tramp(fTrampPos);
            active.forEach(j => { const s = PATH[j.state]; person(s.x, s.y, s.rot); });
            if (blink) fJumpers.filter(j => j.isAngel).forEach(j => fallen(CHECK_X[j.originCheck]));
            if (fMisses > 0) {
                label('MISS', 570, 30);
                for (let i = 0; i < fMisses; i++) person(540 + i * 30, 58, 0);
            }
            if (fState === 'GAMEOVER' && blink) label('GAME OVER', 320, 82, 22);
            label('GAME ' + fMode, fMode === 'A' ? 102 : 596, fMode === 'A' ? 24 : 250, 14);
        }, true);

        const glare = ctx.createLinearGradient(0, 0, W * .6, H);
        glare.addColorStop(0, 'rgba(255,255,255,.22)'); glare.addColorStop(.45, 'rgba(255,255,255,0)');
        ctx.fillStyle = glare; ctx.fillRect(0, 0, W, H);
    }

    // ── Lógica ──────────────────────────────────────────────────
    function updateLogic() {
        if (fState === 'PAUSED_MISS') {
            if (--fPauseTicks <= 0) {
                fJumpers = fJumpers.filter(j => !j.isAngel);
                fState = fMisses >= 3 ? 'GAMEOVER' : 'PLAYING';
            }
            return;
        }
        fSound('tick');
        let su = false;
        for (let i = fJumpers.length - 1; i >= 0; i--) {
            const j = fJumpers[i];
            if (j.isAngel) continue;
            const s = PATH[j.state];
            if (s.check !== null && fTrampPos !== s.check) {
                j.originCheck = j.state; j.isAngel = true;
                fMisses++; fNoMiss = false;
                fState = 'PAUSED_MISS'; fPauseTicks = 10;
                fSound('miss'); su = true;
                continue;
            }
            if (s.check !== null && !su) { fSound('bounce'); su = true; }
            if (++j.state >= PATH.length) {
                fScore++;
                fJumpers.splice(i, 1);
                if (!su) { fSound('score'); su = true; }
                if (fScore % 10 === 0 && fTickInt > 200) fTickInt -= 40;
                if (fScore === 10) unlockAchievement('fire_10');
                if (fScore === 10 && fNoMiss) unlockAchievement('fire_no_miss');
                if (fScore === 25) unlockAchievement('fire_25');
            }
        }
        const act = fJumpers.filter(j => !j.isAngel);
        const max = fMode === 'B' ? 3 : 2;
        // As macas ficam nos quadros 3, 7 e 11: distância múltipla de 4 faria dois caírem juntos.
        // GAME A deixa 2 batidas entre os resgates; GAME B, no mínimo 1.
        const canSpawn = act.length < max && act.every(j => j.state >= (fMode === 'B' ? 5 : 6) &&
            (j.state > 11 || (fMode === 'B' ? j.state % 4 !== 0 : j.state % 4 === 2)));
        const chance = Math.min(0.6, (fMode === 'B' ? 0.3 : 0.15) + fScore * 0.01);
        if (canSpawn && (!act.length || Math.random() < chance)) fJumpers.push({ state: 0, isAngel: false, originCheck: null });
    }

    function gameLoop(ts) {
        if ((fState === 'PLAYING' || fState === 'PAUSED_MISS') && ts - fLastTick > fTickInt) { updateLogic(); fLastTick = ts; }
        render();
        fAnimId = requestAnimationFrame(gameLoop);
    }

    // ── Controles ───────────────────────────────────────────────
    function move(dir) {
        const next = fTrampPos + dir;
        if (fState !== 'PLAYING' || next < 0 || next > 2) return;
        fTrampPos = next; fSound('tick');
    }
    function fKeyDown(e) {
        if (e.target.matches('input, textarea, [contenteditable="true"]')) return;
        if (e.key === 'ArrowLeft') { e.preventDefault(); move(-1); }
        if (e.key === 'ArrowRight') { e.preventDefault(); move(1); }
    }
    window.addEventListener('keydown', fKeyDown);
    window._fireCleaner = () => {
        window.removeEventListener('keydown', fKeyDown);
        if (fAnimId) cancelAnimationFrame(fAnimId);
        fAnimId = null;
        if (fAudioCtx && fAudioCtx.state !== 'closed') fAudioCtx.close();
    };

    function startFire(mode) {
        fInitAudio();
        fMode = mode;
        fScore = 0; fMisses = 0; fTrampPos = 1; fJumpers = [];
        fTickInt = mode === 'B' ? 500 : 600; fPauseTicks = 0; fNoMiss = true;
        fState = 'PLAYING';
        fLastTick = performance.now();
        fSound('score');
        if (!fFirstPlay) {
            fFirstPlay = true;
            unlockAchievement('fire_first');
            gamesPlayed.add('fire');
            if (gamesPlayed.size >= 3) unlockAchievement('game_addict');
        }
    }

    const on = (id, fn) => document.getElementById(id).addEventListener('pointerdown', e => { e.preventDefault(); fn(); });
    on('fire-btn-left', () => move(-1));
    on('fire-btn-right', () => move(1));
    on('fire-a', () => startFire('A'));
    on('fire-b', () => startFire('B'));
    on('fire-time', () => { fState = 'TIME'; fJumpers = []; });

    fAnimId = requestAnimationFrame(gameLoop);
}


        // --- WACKENDER (DEFENDER CLONE) ---

        function openWackender() {
            const container = document.getElementById("doogly-content");

            // --- ESTÉTICA WACKY POMO & 90s TV ---
            const oldStyle = document.getElementById("wack-style");
            if (oldStyle) oldStyle.remove();

            const style = document.createElement("style");
            style.id = "wack-style";
            style.innerHTML = `
@import url('https://fonts.googleapis.com/css2?family=Rubik+Wet+Paint&family=Slackey&display=swap');
#wack-wrapper{font-family:'Slackey',cursive;background:radial-gradient(circle at 14px 14px,#7d76d8 3px,transparent 4px) 0 0/48px 48px,#514aa8}
.wack-hud{display:flex;justify-content:space-between;width:826px;max-width:100%;margin-bottom:6px;font:24px 'Slackey',cursive}
.wack-hud div{padding:5px 16px 1px;border:3px solid #17112b;border-radius:12px;background:linear-gradient(#f4f6f8,#9aa3b5);color:#17112b;box-shadow:0 4px 0 #17112b}
.tv-frame{border:13px solid #a9b1c4;border-radius:30px;background:#17112b;overflow:hidden;box-shadow:0 0 0 4px #17112b,inset 0 0 0 4px #17112b,0 10px 0 4px #17112b}
.wack-hazard{height:10px;background:repeating-linear-gradient(-45deg,#ffd21f 0 12px,#17112b 12px 24px)}
#wack-menu{background:rgba(40,28,92,.82)}
#wack-menu h1{font:74px 'Rubik Wet Paint',cursive;color:#7cf01e;-webkit-text-stroke:8px #17112b;paint-order:stroke fill;text-shadow:0 7px 0 #17112b;transform:rotate(-3deg)}
#wack-menu h2{font:26px 'Slackey',cursive;color:#17112b;background:#ffd21f;border:4px solid #17112b;border-radius:50% 45% 55% 40%;padding:8px 28px 4px;margin:6px 0 18px}
#wack-menu p{color:#ffd21f}#wack-menu p span{color:#fff}
.wack-btn{font:30px 'Slackey',cursive;color:#fff;background:radial-gradient(circle at 35% 25%,#ff9a8a,#e5322d 55%,#a3151c);border:5px solid #17112b;border-radius:40px;padding:14px 36px 8px;box-shadow:0 8px 0 #17112b;cursor:pointer}
.wack-btn:hover{filter:brightness(1.15)}.wack-btn:active{transform:translateY(6px);box-shadow:0 2px 0 #17112b}
`;
            document.head.appendChild(style);

            container.innerHTML = `
                                                    <div id="wack-wrapper" class="w-full h-full flex flex-col items-center justify-center p-4 relative select-none">
<div class="wack-hud"><div>SCORE: <span id="wack-score">0</span></div><div>BOMBS: <span id="wack-bombs">3</span> &nbsp; LIVES: <span id="wack-lives">3</span></div></div>
<div class="relative tv-frame">
<canvas id="wack-scanner" width="800" height="40" class="block"></canvas>
<div class="wack-hazard"></div>
<canvas id="wack-canvas" width="800" height="400" class="block cursor-crosshair"></canvas>
<!-- MENU OVERLAY -->
                                                            <div id="wack-menu" class="absolute inset-0 flex flex-col items-center justify-center bg-black/85 z-30">
                                                                <h1 class="text-7xl text-[#32ff00] mb-2 glitch-font text-center drop-shadow-[4px_4px_0_#ff00ff]">
                                                                    WACKENDER
                                                                </h1>
                                                                <h2 class="text-2xl text-[#ffff00] mb-8 font-bold tracking-widest rotate-2 bg-[#ff00ff] px-2 text-black">
                                                                    SLIME PATROL
                                                                </h2>

                                                                <div class="text-[#ffaa00] mb-8 text-center space-y-2 text-lg">
                                                                    <p>WASD / SETAS = <span class="text-white">MOVER (Inércia!)</span></p>
                                                                    <p>ESPAÇO = <span class="text-white">LASER DE PLASMA</span></p>
                                                                    <p>SHIFT = <span class="text-white">SMART BOMB (Limpa Tela)</span></p>
                                                                </div>

                                                                <button onclick="startWackender()" class="wack-btn">INSERT COIN</button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                `;

            initWackenderLogic();
        }

        function initWackenderLogic() {
            const canvas = document.getElementById('wack-canvas');
            const ctx = canvas.getContext('2d');
            const scannerCanvas = document.getElementById('wack-scanner');
            const sCtx = scannerCanvas.getContext('2d');

            // --- AUDIO CONTEXT (Som Arcade Synth) ---
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            const audioCtx = new AudioContext();

            // Função para som de tiro "PEW"
            function playPew() {
                // Alguns navegadores exigem interação antes de tocar som
                if (audioCtx.state === "suspended") {
                    audioCtx.resume();
                }

                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();

                osc.type = "square"; // Som mais retrô
                osc.frequency.setValueAtTime(900, audioCtx.currentTime);
                osc.frequency.exponentialRampToValueAtTime(
                    200,
                    audioCtx.currentTime + 0.08
                );

                gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
                gain.gain.exponentialRampToValueAtTime(
                    0.001,
                    audioCtx.currentTime + 0.08
                );

                osc.connect(gain);
                gain.connect(audioCtx.destination);

                osc.start();
                osc.stop(audioCtx.currentTime + 0.08);
            }

            // Constantes do Jogo
            const WORLD_WIDTH = 4000; // Mundo muito maior que a tela (Estilo Defender)
            const VIEW_WIDTH = 800;
            const VIEW_HEIGHT = 400;
            const SHOOT_COOLDOWN = 200; // 100ms = 0.1s
            let lastShotTime = 0;

            // Estado Global
            const state = {
                playing: false,
                score: 0,
                lives: 3,
                bombs: 3,
                shake: 0,
                keys: {},
                cameraX: 0,

                wackStarted: false,
                usedBomb: false,

                player: {
                    worldX: 2000,
                    y: 200,
                    w: 40, h: 20,
                    vx: 0, vy: 0,
                    faceRight: true,
                    thrust: 0.8,
                    maxSpeed: 12,
                    friction: 0.96,
                    rotationY: 0,        // ângulo atual (0 = direita, PI = esquerda)
                    targetRotationY: 0   // ângulo desejado
                },

                enemies: [],
                bullets: [],
                particles: [],
                stars: [],
                terrainY: [], // Pontos de altura do terreno
                splats: [],
                tsunami: 0
            };

            // Inicialização de Estrelas e Terreno
            function initBackground() {
                state.stars = Array(100).fill(0).map(() => ({
                    x: Math.random() * WORLD_WIDTH,
                    y: Math.random() * VIEW_HEIGHT,
                    s: Math.random() * 2 + 1,
                    color: Math.random() > 0.8 ? '#ff00ff' : '#ffffff'
                }));

                // Gerar terreno procedural ondulado
                state.terrainY = [];
                let y = 350;
                for (let x = 0; x <= WORLD_WIDTH; x += 50) {
                    y += (Math.random() - 0.5) * 40;
                    if (y > 390) y = 390;
                    if (y < 320) y = 320;
                    state.terrainY.push({ x, y });
                }
            }

            window.startWackender = () => {
                document.getElementById('wack-menu').classList.add('hidden');
                state.playing = true;

                if (!state.wackStarted) {
                    unlockAchievement("wack_first");
                    state.wackStarted = true;
                }

                state.score = 0;
                state.lives = 3;
                state.bombs = 3;
                state.player.worldX = 2000;
                state.player.vx = 0;
                state.player.vy = 0;
                state.enemies = [];
                state.bullets = [];
                state.particles = [];
                state.splats = [];
                state.tsunami = 0;

                updateHUD();
                initBackground();
                spawnWave();
                gameLoop();
            };

            function updateHUD() {
                document.getElementById('wack-score').innerText = state.score;
                document.getElementById('wack-lives').innerText = state.lives;
                document.getElementById('wack-bombs').innerText = state.bombs;
            }

            function spawnWave() {
                // Criar inimigos espalhados pelo mundo
                for (let i = 0; i < 15; i++) {
                    spawnEnemy();
                }
            }

            function spawnEnemy() {
                // Nasce longe do player
                let x = Math.random() * WORLD_WIDTH;
                if (Math.abs(x - state.player.worldX) < 400) x += 500;

                const types = ['lander', 'mutant', 'ufo'];
                const type = types[Math.floor(Math.random() * types.length)];

                state.enemies.push({
                    worldX: x,
                    y: Math.random() * (VIEW_HEIGHT - 100) + 20,
                    w: 30, h: 30,
                    vx: (Math.random() - 0.5) * 6,
                    vy: (Math.random() - 0.5) * 2,
                    type: type,
                    color: type === 'lander' ? '#32ff00' : (type === 'mutant' ? '#ff00ff' : '#ffaa00'),
                    angle: 0
                });
            }

            // Input Handling
            const wackKeyDown = e => {
                if (e.target.matches('input, textarea, [contenteditable="true"]')) return;
                state.keys[e.code] = true;
                if (e.code === 'Space' && state.playing) e.preventDefault();
                if (e.code === 'ShiftLeft' && state.playing) useSmartBomb();
            };
            const wackKeyUp = e => state.keys[e.code] = false;
            window.addEventListener('keydown', wackKeyDown);
            window.addEventListener('keyup', wackKeyUp);

            function shoot() {

                const p = state.player;

                // Direção baseada na rotação 3D
                const dir = Math.cos(p.rotationY) >= 0 ? 1 : -1;

                state.bullets.push({
                    worldX: p.worldX + dir * 20,
                    y: p.y + 5,
                    vx: dir * 25,
                    life: 60,
                    color: Math.random() > 0.5 ? '#ffff00' : '#ffffff'
                });

                state.shake = 3;

                createParticles(
                    p.worldX + dir * 30,
                    p.y + 10,
                    3,
                    '#ffff00'
                );

                playPew();
            }

            function useSmartBomb() {
                if (state.bombs <= 0) return;
                state.bombs--;
                state.usedBomb = true;
                state.shake = 30; // Shake massivo
                state.tsunami = 1;

                // Destruir todos inimigos visíveis (e alguns fora)
                state.enemies.forEach(en => {
                    if (Math.abs(en.worldX - state.player.worldX) < 1500) {
                        createExplosion(en.worldX, en.y, 20, en.color);
                        en.dead = true;
                        state.score += 200;
                    }
                });
                state.enemies = state.enemies.filter(e => !e.dead);
                updateHUD();

                // Flash branco na tela
                ctx.fillStyle = 'white';
                ctx.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
            }

            function createParticles(x, y, count, color) {
                count = Math.min(count, Math.max(0, 120 - state.particles.length));
                for (let i = 0; i < count; i++) {
                    state.particles.push({
                        worldX: x, y: y,
                        vx: (Math.random() - 0.5) * 10,
                        vy: (Math.random() - 0.5) * 10,
                        life: 1.0,
                        color: color,
                        size: Math.random() * 4 + 2
                    });
                }
            }

            function createExplosion(x, y, count, color) {
                state.shake = 8;
                createParticles(x, y, Math.min(count, 24), color);
                if (state.splats.length >= 4) state.splats.shift();
                state.splats.push({ worldX: x, y, color, life: 1, txt: ['PLOFT!', 'SPLAT!', 'BLARGH!', 'GLUP!'][Math.random() * 4 | 0] });
            }

            // --- GAME LOOP ---
            function update() {
                if (!state.playing) return;

                // Sistema de tiro com cooldown
                if (state.keys['Space']) {
                    const now = Date.now();
                    if (now - lastShotTime >= SHOOT_COOLDOWN) {
                        shoot();
                        lastShotTime = now;
                    }
                }

                // 1. Física do Jogador (Defender Style)
                if (state.keys['ArrowUp'] || state.keys['KeyW']) state.player.vy -= state.player.thrust;
                if (state.keys['ArrowDown'] || state.keys['KeyS']) state.player.vy += state.player.thrust;

                if (state.keys['ArrowLeft'] || state.keys['KeyA']) {
                    state.player.vx -= state.player.thrust;
                    state.player.targetRotationY = Math.PI; // 180°
                }

                if (state.keys['ArrowRight'] || state.keys['KeyD']) {
                    state.player.vx += state.player.thrust;
                    state.player.targetRotationY = 0; // 0°
                }

                // Giro 3D: sempre passa pela frente da tela
                const p = state.player;
                p.rotationY += (p.targetRotationY - p.rotationY) * 0.13;

                // Fricção e Limite
                state.player.vx *= state.player.friction;
                state.player.vy *= state.player.friction;

                // Clamp velocidade máxima
                state.player.vx = Math.max(Math.min(state.player.vx, state.player.maxSpeed), -state.player.maxSpeed);
                state.player.vy = Math.max(Math.min(state.player.vy, 10), -10);

                // Aplicar movimento
                state.player.worldX += state.player.vx;
                state.player.y += state.player.vy;

                // Wrap World (Mundo Infinito)
                if (state.player.worldX < 0) state.player.worldX += WORLD_WIDTH;
                if (state.player.worldX > WORLD_WIDTH) state.player.worldX -= WORLD_WIDTH;

                // Limite Vertical
                if (state.player.y < 20) { state.player.y = 20; state.player.vy = 0; }
                if (state.player.y > VIEW_HEIGHT - 40) { state.player.y = VIEW_HEIGHT - 40; state.player.vy = -2; } // Bounce no chão

                // Câmera segue o jogador (centralizado)
                state.cameraX = state.player.worldX - VIEW_WIDTH / 2;

                // 2. Balas
                state.bullets.forEach(b => {
                    b.worldX += b.vx;
                    b.life--;
                    // Wrap balas
                    if (b.worldX < 0) b.worldX += WORLD_WIDTH;
                    if (b.worldX > WORLD_WIDTH) b.worldX -= WORLD_WIDTH;
                });
                state.bullets = state.bullets.filter(b => b.life > 0);

                // 3. Inimigos
                if (state.enemies.length < 5) spawnEnemy(); // Respawn contínuo

                state.enemies.forEach(en => {
                    // Comportamento simples de perseguição "Wacky"
                    en.angle += 0.1;

                    if (en.type === 'lander') {
                        en.worldX += en.vx;
                    } else if (en.type === 'mutant') {
                        // Mutante oscila e persegue
                        en.worldX += en.vx * 1.5;
                        en.y += Math.sin(en.angle) * 2;
                    } else {
                        // UFO teleporta ou move rápido
                        en.worldX += en.vx * 2;
                    }

                    // Wrap Inimigos
                    if (en.worldX < 0) en.worldX += WORLD_WIDTH;
                    if (en.worldX > WORLD_WIDTH) en.worldX -= WORLD_WIDTH;

                    // Colisões (Lógica simplificada para wrap-world é chata, vamos checar proximidade relativa)
                    // Bala x Inimigo
                    state.bullets.forEach(b => {
                        // Checar colisão considerando o wrap
                        let dx = Math.abs(b.worldX - en.worldX);
                        if (dx > WORLD_WIDTH / 2) dx = WORLD_WIDTH - dx; // Perto pela borda

                        if (dx < en.w && Math.abs(b.y - en.y) < en.h) {
                            en.dead = true;
                            b.life = 0;
                            state.score += 150;
                            createExplosion(en.worldX, en.y, 10, en.color);
                            updateHUD();
                            if (state.score >= 1000) {
                                unlockAchievement("wack_1000");
                            }
                        }
                    });

                    // Player x Inimigo
                    let pdx = Math.abs(state.player.worldX - en.worldX);
                    if (pdx > WORLD_WIDTH / 2) pdx = WORLD_WIDTH - pdx;

                    if (pdx < 30 && Math.abs(state.player.y - en.y) < 30) {
                        en.dead = true;
                        state.lives--;
                        state.shake = 20;
                        createExplosion(state.player.worldX, state.player.y, 50, '#ff0000');
                        updateHUD();
                        if (state.lives <= 0) gameOver();
                    }
                });
                state.enemies = state.enemies.filter(e => !e.dead);

                // 4. Partículas
                state.particles.forEach(p => {
                    p.worldX += p.vx;
                    p.y += p.vy;
                    p.life -= 0.05;
                });
                state.particles = state.particles.filter(p => p.life > 0);

                // Shake Decay
                if (state.shake > 0) state.shake *= 0.9;
                if (state.shake < 0.5) state.shake = 0;
            }

            // --- DRAWING ---
            function draw() {
                // Limpar Telas
                ctx.fillStyle = '#000000'; // Fundo do jogo
                ctx.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);

                sCtx.fillStyle = '#000000'; // Fundo Scanner
                sCtx.fillRect(0, 0, 800, 40);

                // Screen Shake
                const shakeX = (Math.random() - 0.5) * state.shake;
                const shakeY = (Math.random() - 0.5) * state.shake;

                ctx.save();
                ctx.translate(shakeX, shakeY);

                // 1. Desenhar Fundo (Estrelas com Parallax)
                // Para desenhar fundo infinito, desenhamos com base na cameraX
                drawStars(ctx);
                drawScenery(ctx);

                // 2. Desenhar Entidades (Considerando o Wrap)
                // A função drawRelative desenha o objeto se ele estiver visível na camera
                drawPlayer(ctx);

                state.enemies.forEach(en => drawRelative(ctx, en.worldX, en.y, () => drawEnemy(ctx, en)));
                state.bullets.forEach(b => drawRelative(ctx, b.worldX, b.y, () => drawBullet(ctx, b)));
                state.particles.forEach(p => drawRelative(ctx, p.worldX, p.y, () => drawParticle(ctx, p)));
                state.splats.forEach(o => drawRelative(ctx, o.worldX, o.y, () => drawSplat(ctx, o)));
                state.splats = state.splats.filter(o => (o.life -= 0.03) > 0);
                if (state.tsunami > 0) { drawTsunami(ctx); state.tsunami -= 0.025; }

                ctx.restore();

                // 3. Desenhar Scanner (Mini-mapa)
                drawScanner(sCtx);
            }

            // Helper: Desenha algo na tela convertendo WorldX para ScreenX
            // Lida com o problema do wrap-around (desenha duas vezes se estiver na borda)
            function drawRelative(context, worldX, y, drawFn) {
                // Calcula posição na tela
                let screenX = worldX - state.cameraX;

                // Ajuste wrap
                if (screenX < -VIEW_WIDTH) screenX += WORLD_WIDTH;
                if (screenX > WORLD_WIDTH - VIEW_WIDTH) screenX -= WORLD_WIDTH;

                // Desenhar principal
                if (screenX > -100 && screenX < VIEW_WIDTH + 100) {
                    context.save();
                    context.translate(screenX, y);
                    drawFn();
                    context.restore();
                }

                // Desenhar cópia para borda (Wrap visual suave)
                // Se a camera está perto do fim do mundo, desenhamos o começo do mundo logo depois
                // Essa lógica é complexa, vamos simplificar desenhando sempre offsets se perto das bordas
                let wrapOffset = 0;
                if (worldX < state.cameraX && (worldX + WORLD_WIDTH) - state.cameraX < VIEW_WIDTH) {
                    wrapOffset = WORLD_WIDTH;
                } else if (worldX > state.cameraX && worldX - WORLD_WIDTH - state.cameraX > -VIEW_WIDTH) {
                    wrapOffset = -WORLD_WIDTH;
                }

                if (wrapOffset !== 0) {
                    context.save();
                    context.translate(worldX + wrapOffset - state.cameraX, y);
                    drawFn();
                    context.restore();
                }
            }

            const INK = '#17112b';
            function blob(c, path, fill, lw = 4) {
                c.beginPath(); path(); c.fillStyle = fill; c.strokeStyle = INK; c.lineWidth = lw; c.lineJoin = 'round';
                c.stroke(); c.fill();
            }
            const circ = (c, x, y, r, fill, lw = 3) => blob(c, () => c.arc(x, y, r, 0, Math.PI * 2), fill, lw);
            const wrap = (v, m) => ((v % m) + m) % m;

            function pipe(c, x, y, w, h, color) {
                const v = h > w, g = c.createLinearGradient(x, y, v ? x + w : x, v ? y : y + h);
                g.addColorStop(0, color); g.addColorStop(.3, '#e8ecf6'); g.addColorStop(.55, color); g.addColorStop(1, '#2c2752');
                c.fillStyle = g; c.fillRect(x, y, w, h);
            }

            // --- CENÁRIO BRYCE 3D x WACKY POMO: camadas de 800px renderizadas uma única vez ---
            // Ruído fractal que se repete na horizontal
            function noise(x, y, cell) {
                const n = 800 / cell, X = x / cell, Y = y / cell, i = Math.floor(X), j = Math.floor(Y);
                const h = (a, b) => { const v = Math.sin(wrap(a, n) * 127.1 + b * 311.7) * 43758.5; return v - Math.floor(v); };
                const u = (X - i) ** 2 * (3 - 2 * (X - i)), w = (Y - j) ** 2 * (3 - 2 * (Y - j));
                const top = h(i, j) + (h(i + 1, j) - h(i, j)) * u, bot = h(i, j + 1) + (h(i + 1, j + 1) - h(i, j + 1)) * u;
                return top + (bot - top) * w;
            }
            const rock = (x, y) => noise(x, y, 50) * .6 + noise(x, y, 20) * .28 + noise(x, y, 8) * .12;

            // Montanha com relevo iluminado, veios de mármore, névoa no pé e crista neon
            function mountains(base, amp, peaks, dark, light, edge) {
                const cv = document.createElement('canvas');
                cv.width = 800; cv.height = 400;
                const g = cv.getContext('2d'), img = g.createImageData(800, 400), ridge = [];
                for (let x = 0; x < 800; x++) {
                    const top = base - amp * Math.pow(Math.abs(Math.sin(x * Math.PI * peaks / 800)), 1.4) - (noise(x, 0, 40) - .5) * amp * .7;
                    ridge.push(top);
                    for (let y = Math.max(0, Math.ceil(top)); y < 400; y++) {
                        const lit = Math.max(0, Math.min(1, .45 + (rock(x, y) - rock(x + 4, y + 3)) * 4.5));
                        const vein = Math.pow(Math.abs(Math.sin(y * .09 + rock(x, y) * 11)), 12) * .35;
                        const haze = Math.min(.75, (y - top) / 130), i = (y * 800 + x) * 4;
                        for (let k = 0; k < 3; k++) img.data[i + k] = (dark[k] + (light[k] - dark[k]) * Math.min(1, lit + vein)) * (1 - haze);
                        img.data[i + 3] = 255;
                    }
                }
                g.putImageData(img, 0, 0);
                g.beginPath(); ridge.forEach((y, x) => g.lineTo(x, y)); g.lineTo(800, ridge[0]);
                g.strokeStyle = edge; g.globalAlpha = .25; g.lineWidth = 10; g.stroke();
                g.globalAlpha = 1; g.lineWidth = 2.5; g.stroke();
                return cv;
            }

            // Coluna de doce torta, com volume de cilindro e bola cromada no topo
            function column(g, x, y, ball) {
                g.save(); g.translate(x, y); g.rotate((x % 3 - 1) * .09);
                g.beginPath(); g.rect(-13, 0, 26, 170); g.clip();
                g.fillStyle = '#f4e9ff'; g.fillRect(-13, 0, 26, 170);
                g.fillStyle = '#e0218a';
                for (let k = -20; k < 180; k += 30) { g.beginPath(); g.moveTo(-13, k); g.lineTo(13, k + 18); g.lineTo(13, k + 32); g.lineTo(-13, k + 14); g.fill(); }
                const sh = g.createLinearGradient(-13, 0, 13, 0);
                sh.addColorStop(0, 'rgba(0,0,0,.55)'); sh.addColorStop(.3, 'rgba(255,255,255,.35)'); sh.addColorStop(1, 'rgba(10,0,30,.8)');
                g.fillStyle = sh; g.fillRect(-13, 0, 26, 170);
                g.restore();
                g.drawImage(ball, x - 26, y - 44, 52, 52);
            }

            const orb = (color, refl, veins) => render([[0, 0, 0, 30, 30, 30, color, refl, veins]]);
            function bakeScenery() {
                const chrome = orb([190, 190, 215], .8), planet = orb([235, 120, 30], .12, .8), jade = orb([40, 190, 120], .25, .7);
                const far = mountains(330, 110, 3, [18, 4, 45], [105, 45, 160], '#8a2be2');
                const mid = mountains(365, 80, 5, [4, 25, 45], [30, 150, 160], '#ff00ff');
                const m = mid.getContext('2d');
                m.globalCompositeOperation = 'destination-over'; // colunas atrás das montanhas
                column(m, 150, 250, chrome); column(m, 540, 280, jade); column(m, 610, 300, chrome);
                return { far, mid, near: mountains(376, 40, 8, [15, 40, 8], [100, 185, 40], '#32ff00'), chrome, planet, jade };
            }

            function drawScenery(c) {
                const S = window._wackScenery || (window._wackScenery = bakeScenery());
                const t = Date.now() / 1000;
                const tile = p => wrap(-state.cameraX * p, 800);
                const floating = (img, x, y, size) => [x - 800, x, x + 800].forEach(X => {
                    if (X > -size && X < VIEW_WIDTH + size) c.drawImage(img, X - size / 2, y - size / 2, size, size);
                });
                const layer = (img, p) => { const x = tile(p); c.drawImage(img, x - 800, 0); c.drawImage(img, x, 0); };

                // Planeta de mármore com anel listrado
                const px = wrap(560 + tile(.2), 800);
                [px - 800, px, px + 800].forEach(x => {
                    const ring = (a, b) => {
                        c.lineWidth = 9; c.strokeStyle = '#ffd21f'; c.beginPath(); c.ellipse(x, 92, 74, 17, -.3, a, b); c.stroke();
                        c.lineWidth = 3; c.strokeStyle = '#e0218a'; c.stroke();
                    };
                    ring(Math.PI, Math.PI * 2);
                    c.drawImage(S.planet, x - 50, 42, 100, 100);
                    ring(0, Math.PI);
                });

                layer(S.far, .2);
                floating(S.chrome, wrap(200 + tile(.4), 800), 140 + Math.sin(t) * 10, 44);
                floating(S.jade, wrap(330 + tile(.4), 800), 195 + Math.sin(t * 1.4) * 8, 24);
                layer(S.mid, .4);
                layer(S.near, 1);
            }

            function drawStars(c) {
                c.fillStyle = '#ffffff';
                state.stars.forEach(s => {
                    let sx = s.x - state.cameraX * (s.s * 0.1); // Parallax
                    // Wrap visual das estrelas
                    sx = ((sx % VIEW_WIDTH) + VIEW_WIDTH) % VIEW_WIDTH;

                    c.globalAlpha = Math.random() * 0.5 + 0.5;
                    c.fillStyle = s.color;
                    c.fillRect(sx, s.y, s.s, s.s);
                });
                c.globalAlpha = 1.0;
            }

            // --- NAVE: um triângulo com espessura, girando em falso 3D ---
            function drawPlayer(c) {
                const p = state.player, yaw = p.rotationY, turn = Math.sin(yaw);
                const speed = Math.min(Math.abs(p.vx) / p.maxSpeed, 1);
                const project = (x, y, z) => {
                    const X = x * Math.cos(yaw) - z * Math.sin(yaw), Z = x * Math.sin(yaw) + z * Math.cos(yaw);
                    const k = 120 / (120 - Z); // perspectiva forte: o bico cresce ao passar pela frente
                    return [X * k, y * k];
                };
                const face = (pts, fill) => blob(c, () => { pts.forEach(q => c.lineTo(q[0], q[1])); c.closePath(); }, fill, 3);
                const tri = z => [project(26, 0, z), project(-20, -15, z), project(-20, 15, z)];
                const near = Math.cos(yaw) >= 0 ? 7 : -7;
                const front = tri(near), back = tri(-near);

                c.save();
                c.translate(VIEW_WIDTH / 2, p.y + 3);
                c.rotate(p.vy * 0.025 * Math.cos(yaw) - turn * 0.12);
                // rastro de slime
                const tail = project(-22, 0, 0), end = project(-30 - speed * 18 - Math.random() * 6, 0, 0);
                c.strokeStyle = '#ff00ff'; c.lineWidth = 7; c.lineCap = 'round';
                c.beginPath(); c.moveTo(tail[0], tail[1]); c.lineTo(end[0], end[1]); c.stroke();

                face(back, '#3f7d10');
                [[1, 2, '#6a1bb0'], [0, 1, '#b7ff5a'], [2, 0, '#4a9e14']]
                    .forEach(([a, b, color]) => face([back[a], back[b], front[b], front[a]], color));
                face(front, '#6ede1e');
                c.restore();
            }

            // --- INIMIGOS ESTILO BRYCE 3D: traçados por raios uma vez e reaproveitados ---
            // Forma: [x, y, z, rx, ry, rz, cor, reflexo, veios de mármore]
            function render(shapes) {
                const S = 128, cv = document.createElement('canvas');
                cv.width = cv.height = S;
                const g = cv.getContext('2d'), img = g.createImageData(S, S);
                const L = [-0.5, -0.65, 0.57];
                for (let py = 0; py < S; py++) for (let px = 0; px < S; px++) {
                    const x = px / 2 - 32, y = py / 2 - 32;
                    let hit = null, top = -1e9;
                    for (const f of shapes) {
                        const u = (x - f[0]) / f[3], v = (y - f[1]) / f[4], d = 1 - u * u - v * v;
                        if (d <= 0) continue;
                        const w = Math.sqrt(d), z = f[2] + f[5] * w;
                        if (z > top) { top = z; hit = { f, n: [u / f[3], v / f[4], w / f[5]] }; }
                    }
                    if (!hit) continue;
                    const { f, n } = hit, len = Math.hypot(...n);
                    n[0] /= len; n[1] /= len; n[2] /= len;
                    const R = [2 * n[2] * n[0], 2 * n[2] * n[1], 2 * n[2] * n[2] - 1];
                    // Ambiente refletido: céu em degradê e chão xadrez
                    let env;
                    if (R[1] < 0) { const k = Math.min(1, -R[1]); env = [255 - 220 * k, 150 - 130 * k, 210 - 90 * k]; }
                    else {
                        const d = 1 / (R[1] + .15);
                        env = (Math.floor(R[0] * d * 2) + Math.floor(R[2] * d * 2)) & 1 ? [40, 10, 70] : [60, 220, 200];
                    }
                    const vein = f[8] ? Math.pow(Math.abs(Math.sin(x * .28 + Math.sin(y * .33 + x * .11) * 2.4)), 6) * f[8] : 0;
                    const diff = Math.max(0, n[0] * L[0] + n[1] * L[1] + n[2] * L[2]);
                    const spec = Math.pow(Math.max(0, R[0] * L[0] + R[1] * L[1] + R[2] * L[2]), 30) * 255;
                    const refl = f[7] + Math.pow(1 - n[2], 3) * .5; // borda mais espelhada
                    const i = (py * S + px) * 4;
                    for (let k = 0; k < 3; k++) {
                        const base = f[6][k] * (1 - vein) + 245 * vein;
                        img.data[i + k] = base * (.22 + .9 * diff) * (1 - refl) + env[k] * refl + spec;
                    }
                    img.data[i + 3] = 255;
                }
                g.putImageData(img, 0, 0);
                return cv;
            }

            const eyeBall = (x, y, z, r) => [
                [x, y, z, r, r, r, [245, 245, 235], .08],
                [x + r * .15, y + r * .1, z + r * .75, r * .45, r * .45, r * .45, [15, 10, 30], .2]
            ];
            const around = (n, fn) => Array.from({ length: n }, (_, i) => fn(i / n * Math.PI * 2, i));

            const SPRITES = window._wackSprites || (window._wackSprites = {
                lander: render([ // gosma de jade
                    [0, -2, 0, 20, 18, 16, [70, 210, 25], .15, .55],
                    ...[-12, 0, 12].map((x, i) => [x, 16 + (i === 1 ? 4 : 0), 2, 5, 9, 5, [70, 210, 25], .2]),
                    ...eyeBall(0, -5, 12, 9)
                ]),
                mutant: render([ // bolha de mármore com bolotas cromadas
                    [0, 0, 0, 17, 17, 17, [215, 30, 190], .15, .7],
                    ...around(8, a => [Math.cos(a) * 20, Math.sin(a) * 20, -2, 6, 6, 6, [200, 200, 225], .7]),
                    ...eyeBall(-6, -5, 14, 6), ...eyeBall(8, -7, 12, 4.5),
                    [1, 8, 13, 9, 4, 5, [35, 0, 45], .05]
                ]),
                ufo: render([ // disco cromado com cúpula de vidro
                    [0, -8, 0, 13, 13, 13, [70, 220, 255], .45],
                    [0, 4, 4, 30, 10, 20, [235, 160, 50], .55],
                    [0, 10, 0, 14, 7, 14, [150, 150, 180], .7],
                    ...[-18, -6, 6, 18].map(x => [x, 5, 22, 3, 3, 3, [255, 60, 50], .1]),
                    [0, -25, 0, 4, 4, 4, [230, 40, 40], .3]
                ])
            });

            function drawEnemy(c, en) {
                const t = Date.now() / 1000 + en.angle, sq = Math.sin(t * 8) * .07;
                if (en.type === 'ufo') c.rotate(Math.sin(t * 3) * .18);
                else if (en.type === 'mutant') c.rotate(Math.sin(t * 5) * .25);
                const k = en.type === 'ufo' ? 0 : sq;
                c.scale(1 + k, 1 - k);
                c.drawImage(SPRITES[en.type], -28, -28, 56, 56);
            }

            function drawBullet(c, b) {
                const d = Math.sign(b.vx);
                blob(c, () => { c.moveTo(d * 16, 0); c.quadraticCurveTo(d * 8, -8, -d * 22, 0); c.quadraticCurveTo(d * 8, 8, d * 16, 0); }, '#ffe42b', 3);
                circ(c, d * 8, 0, 3, '#fff', 0.1);
            }

            function drawParticle(c, p) {
                c.globalAlpha = Math.max(0, p.life);
                circ(c, 0, 0, p.size, p.color, 2);
                c.globalAlpha = 1;
            }

            function drawSplat(c, o) {
                c.save();
                c.globalAlpha = Math.min(1, o.life * 2);
                c.translate(0, -(1 - o.life) * 24);
                c.rotate(-.15);
                c.font = "24px 'Slackey', cursive"; c.textAlign = 'center';
                c.lineWidth = 6; c.strokeStyle = INK; c.lineJoin = 'round';
                c.strokeText(o.txt, 0, 0); c.fillStyle = o.color; c.fillText(o.txt, 0, 0);
                c.restore();
            }

            function drawTsunami(c) {
                const x = (1 - state.tsunami) * 1100 - 150;
                c.globalAlpha = Math.min(.85, state.tsunami * 1.5);
                blob(c, () => {
                    c.moveTo(-20, -20);
                    for (let y = -20; y <= 420; y += 40) c.quadraticCurveTo(x + 90, y - 20, x + Math.sin(y) * 20, y);
                    c.lineTo(-20, 420); c.closePath();
                }, '#7cf01e', 6);
                c.globalAlpha = 1;
            }

            // Radar em painel industrial: forma diferente para cada inimigo
            function drawScanner(c) {
                const scale = 800 / WORLD_WIDTH;
                c.fillStyle = '#000'; c.fillRect(0, 0, 800, 40);
                c.strokeStyle = '#12330c'; c.lineWidth = 1;
                for (let x = 0; x <= 800; x += 40) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 40); c.stroke(); }
                const camX = state.cameraX * scale, camW = VIEW_WIDTH * scale;
                c.strokeStyle = '#ffd21f'; c.lineWidth = 2;
                [-800, 0, 800].forEach(o => c.strokeRect(camX + o, 2, camW, 36));
                state.enemies.forEach(en => {
                    const x = en.worldX * scale, y = en.y / 10 + 5;
                    c.fillStyle = en.color; c.beginPath();
                    if (en.type === 'lander') c.arc(x, y, 3.5, 0, 7);
                    else if (en.type === 'mutant') { c.moveTo(x, y - 5); c.lineTo(x + 4, y + 3); c.lineTo(x - 4, y + 3); }
                    else c.rect(x - 5, y - 2, 10, 4);
                    c.fill();
                });
                circ(c, state.player.worldX * scale, state.player.y / 10 + 5, 4, '#fff', 2);
            }

            let _wackRafId = null;

            function gameLoop() {
                if (!state.playing) return;
                update();
                draw();
                _wackRafId = requestAnimationFrame(gameLoop);
            }

            // Expõe cleaner para closeWindow
            window._wackCleaner = () => {
                window.removeEventListener('keydown', wackKeyDown);
                window.removeEventListener('keyup', wackKeyUp);
                state.playing = false;
                if (_wackRafId) { cancelAnimationFrame(_wackRafId); _wackRafId = null; }
                if (audioCtx && audioCtx.state !== 'closed') audioCtx.close();
            };

            function gameOver() {
                // Terminou sem usar bomba
                if (!state.usedBomb) {
                    unlockAchievement("wack_no_bomb");
                }
                state.playing = false;
                document.getElementById('wack-menu').classList.remove('hidden');
                document.querySelector('#wack-menu h1').innerText = "GAME OVER";
                document.querySelector('#wack-menu h1').classList.add("text-red-500");
                document.querySelector('#wack-menu h2').innerText = `FINAL SCORE: ${state.score}`;
            }

            // Cena de fundo da tela inicial
            initBackground();
            state.cameraX = 1600;
            draw();
        }


        function unlockAchievement(id) {
            if (unlockedAchievements.has(id)) return;

            const ach = ACHIEVEMENTS.find(a => a.id === id);
            if (!ach) return;

            unlockedAchievements.add(id);

            glossowsXP += 50;
            glossowsAchievements.push(ach.name);

            showAchievementPopup(ach);

            AudioEngine.resume();
            AudioEngine.playAchievement();

            saveProgress(); // ← salva automaticamente

            // Lenda Glossows
            if (unlockedAchievements.size >= 10 && !unlockedAchievements.has("all_unlock")) {
                unlockAchievement("all_unlock");
            }
        }

        function showAchievementPopup(ach) {
            const container = document.getElementById("achievement-popup-container");

            const div = document.createElement("div");
            div.className = "achievement-popup";
            div.innerHTML = `
                                                    <strong><i class="fas fa-trophy"></i> ${ach.name}</strong><br>
                                                    <span>${ach.desc}</span>
                                                `;

            container.appendChild(div);

            setTimeout(() => {
                div.style.opacity = "0";
                setTimeout(() => div.remove(), 500);
            }, 4000);
        }

        function renderAchievements(winId) {
            const content = document.getElementById(`hub-content-${winId}`);

            content.innerHTML = `
                                                    <h2 style="color:#2b5797;"><i class="fas fa-trophy"></i> Conquistas</h2>
                                                    <div class="achievements-box">
                                                        ${ACHIEVEMENTS.map(a => {
                const unlocked = unlockedAchievements.has(a.id);
                return `
                                                                <div class="achievement-item ${unlocked ? 'unlocked' : ''}">
                                                                    <strong>${a.name}</strong>
                                                                    <div>${a.desc}</div>
                                                                </div>
                                                            `;
            }).join("")}
                                                    </div>
                                                `;
        }

        function hubSelect(winId, section) {
            const el = document.getElementById(`hub-content-${winId}`);

            if (section === 'stats') {
                el.innerHTML = `
                                                            <div class="hub-panel">
                                                                <b>Apps abertos:</b> ${Object.keys(windowState).length}
                                                            </div>
                                                            <div class="hub-panel">
                                                                <b>Total de janelas abertas na sessão:</b> ${zIndexCounter}
                                                            </div>
                                                        `;
            }

            if (section === 'version') {
                el.innerHTML = `
                                                            <div class="hub-panel">
                                                                <b>Sistema:</b> Glossows XP
                                                            </div>
                                                            <div class="hub-panel">
                                                                <b>Versão:</b> 10.0.00
                                                            </div>
                                                            <div class="hub-panel">
                                                                <b>Build:</b> Service Pack 3
                                                            </div>
                                                        `;
            }

            if (section === 'uptime') {
                const seconds = Math.floor((Date.now() - glossowsStartTime) / 1000);
                el.innerHTML = `
                                                            <div class="hub-panel">
                                                                <b>Tempo ligado:</b> ${seconds} segundos
                                                            </div>
                                                        `;
            }

            if (section === 'xp') {
                el.innerHTML = `
                                                            <div class="hub-panel">
                                                                <b>XP atual:</b> ${glossowsXP}
                                                            </div>
                                                        `;
            }

            if (section === 'achievements') {
                el.innerHTML = `
                                                <div class="achievements-box">
                                                    ${ACHIEVEMENTS.map(a => {
                    const unlocked = unlockedAchievements.has(a.id);
                    return `
                                                            <div class="achievement-item ${unlocked ? 'unlocked' : ''}">
                                                                <strong>${a.name}</strong>
                                                                <div class="rarity-text rarity-${a.rarity}">
                                                                    ${a.rarity.toUpperCase()}
                                                                </div>
                                                                <div>${a.desc}</div>
                                                            </div>
                                                        `;
                }).join("")}
                                                </div>
                                                `;
            }

            if (section === 'credits') {
                el.innerHTML = `
        <h2 style="font-size:16px; color:#2b5797; margin-bottom:10px;">Créditos</h2>

        <div class="hub-panel">
            <b><i class="fas fa-laptop-code"></i> Desenvolvedor</b><br>
            Renan Studios — design, código e conceito do Glossows XP
        </div>

        <div class="hub-panel">
            <b><i class="fas fa-music"></i> Trilha Sonora</b><br>
            <i>Rafflesia Online</i> — por <a href="#" style="color:#2b5797;">Xploshi</a>
        </div>

        <div class="hub-panel">
            <b><i class="fas fa-palette"></i> Ícones</b><br>
            <a href="https://fontawesome.com" style="color:#2b5797;">Font Awesome</a> — biblioteca de ícones
        </div>

        <div class="hub-panel">
            <b><i class="fas fa-wind"></i> Estilização</b><br>
            <a href="https://tailwindcss.com" style="color:#2b5797;">Tailwind CSS</a> — framework de CSS utilitário
        </div>

        <div style="margin-top:15px; font-size:11px; color:#888; text-align:center;">
            Glossows XP © Renan Studios • Todos os direitos reservados
        </div>
    `;
            }
        }

        /* Mouse */
        lockscreen.addEventListener('mousedown', e => startDragLock(e.clientY));
        document.addEventListener('mousemove', e => moveDragLock(e.clientY));
        document.addEventListener('mouseup', endDragLock);

        /* Touch */
        lockscreen.addEventListener('touchstart', e => startDragLock(e.touches[0].clientY));
        lockscreen.addEventListener('touchmove', e => moveDragLock(e.touches[0].clientY));
        lockscreen.addEventListener('touchend', endDragLock);

        // --- MOTOR DE ÁUDIO (Web Audio API) ---
        const AudioEngine = (() => {
            const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

            function playTone(freq, type, duration, volume) {
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();

                osc.type = type; // 'sine', 'square', 'sawtooth', 'triangle'
                osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

                gain.gain.setValueAtTime(volume, audioCtx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);

                osc.connect(gain);
                gain.connect(audioCtx.destination);

                osc.start();
                osc.stop(audioCtx.currentTime + duration);
            }

            return {

                playAchievement: () => {
                    const now = audioCtx.currentTime;

                    function note(freq, delay) {
                        const osc1 = audioCtx.createOscillator();
                        const osc2 = audioCtx.createOscillator(); // harmônico leve
                        const gain = audioCtx.createGain();

                        osc1.type = 'sine';
                        osc2.type = 'triangle';

                        osc1.frequency.setValueAtTime(freq, now + delay);
                        osc2.frequency.setValueAtTime(freq * 2, now + delay); // harmônico 1 oitava acima

                        // envelope mais suave
                        gain.gain.setValueAtTime(0.0001, now + delay);
                        gain.gain.linearRampToValueAtTime(0.18, now + delay + 0.05); // ataque rápido
                        gain.gain.exponentialRampToValueAtTime(0.0001, now + delay + 0.4);

                        osc1.connect(gain);
                        osc2.connect(gain);
                        gain.connect(audioCtx.destination);

                        osc1.start(now + delay);
                        osc2.start(now + delay);

                        osc1.stop(now + delay + 0.4);
                        osc2.stop(now + delay + 0.4);
                    }

                    note(329.63, 0);     // E
                    note(392.00, 0.45);  // G
                    note(261.63, 0.70);  // C4
                },

                playJump: () => playTone(400, 'triangle', 0.2, 0.1),
                playPoint: () => {
                    playTone(600, 'sine', 0.1, 0.1);
                    setTimeout(() => playTone(900, 'sine', 0.1, 0.1), 50);
                },
                playHit: () => {
                    playTone(200, 'sawtooth', 0.3, 0.1);
                    playTone(100, 'sawtooth', 0.5, 0.1);
                },
                resume: () => { if (audioCtx.state === 'suspended') audioCtx.resume(); }
            };
        })();

        // --- DESKTOP ICONS ---
        const desktop = document.getElementById('desktop');
        apps.forEach(app => {
            const el = document.createElement('div');
            el.className = 'icon';
            el.innerHTML = `
                                                                    <div class="icon-img"><i class="fas ${app.icon} ${app.color}"></i></div>
                                                                    <div class="text-xs font-semibold drop-shadow-md">${app.name}</div>
                                                                `;
            el.onclick = () => openApp(app.id);
            desktop.appendChild(el);
        });

        // --- WINDOW MANAGER ---
        function openApp(appId) {
            const app = apps.find(a => a.id === appId);

            // Conta janelas abertas
            const totalOpen = Object.keys(windowState).length + 1;

            if (totalOpen === 5) unlockAchievement("open_app");
            if (totalOpen === 10) unlockAchievement("open_10");

            if (appId === "hub") unlockAchievement("hub_visit");
            const winId = 'win-' + Date.now();

            const win = document.createElement('div');
            win.className = 'window';
            win.id = winId;
            win.style.left = (50 + Math.random() * 50) + 'px';
            win.style.top = (50 + Math.random() * 50) + 'px';
            win.style.zIndex = ++zIndexCounter;

            // --- TASKBAR ICON ---
            const taskIcon = document.createElement('div');
            taskIcon.className = 'taskbar-app';
            taskIcon.innerHTML = `<i class="fas ${app.icon} ${app.color}"></i>`;

            taskbarApps.appendChild(taskIcon);

            // anima entrada
            requestAnimationFrame(() => taskIcon.classList.add('show'));

            windowState[winId] = {
                app,
                minimized: false,
                taskIcon
            };

            // clicar no ícone restaura / foca
            taskIcon.onclick = () => {
                const w = document.getElementById(winId);
                if (!w) return;

                if (windowState[winId].minimized) {
                    w.style.display = 'flex';
                    windowState[winId].minimized = false;
                }

                w.style.zIndex = ++zIndexCounter;
                setActiveTask(winId);
            };

            // Content Generator
            let contentHTML = generateAppContent(appId, winId);

            win.innerHTML = `
                                                                    <div class="title-bar" onmousedown="startDrag(event, '${winId}')">
                                                                        <span class="flex items-center gap-2"><i class="fas ${app.icon}"></i> ${app.name}</span>
                                                                        <div class="window-controls">
                                                                            <div class="win-btn btn-min" onclick="minimizeWindow('${winId}')"><i class="fas fa-minus text-[8px]"></i></div>
                                                                            <div class="win-btn btn-max" onclick="maximizeWindow('${winId}')"><i class="far fa-square text-[8px]"></i></div>
                                                                            <div class="win-btn btn-close" onclick="closeWindow('${winId}')"><i class="fas fa-times text-[8px]"></i></div>
                                                                        </div>
                                                                    </div>
                                                                    <div class="window-content">
                                                                        ${contentHTML}
                                                                    </div>
                                                                `;

            // Bring to front on click
            win.addEventListener('mousedown', () => {
                win.style.zIndex = ++zIndexCounter;
            });

            document.getElementById('windows-area').appendChild(win);

            // Init scripts for specific apps
            if (appId === 'paint') initPaint(winId);
            if (appId === 'ttt') initTTT(winId);
            if (appId === 'snake') initSnake(winId);
            if (appId === 'cmd') initCMD(winId);
            if (appId === 'mines') initMines(winId);
            if (appId === 'tetris') initTetris(winId);
            if (appId === 'notepad') npInit(winId);
            if (appId === 'notepad') {
                win.style.width = '680px';
                win.style.height = '520px';
            }
            if (appId === 'glossybird') {
                setTimeout(() => startGlossyBird(`glossyBird-${winId}`), 50);
            }
            if (appId === 'breakout') setTimeout(() => initBreakout(winId), 50);
            if (appId === 'glosspong') {
                win.style.width = '640px';
                win.style.height = '460px';
                setTimeout(() => initGlossyPong(winId), 50);
            }
            if (appId === 'glossplay') setTimeout(() => initGlossPlay(winId), 50);

            const games = ["tetris", "snake", "ttt", "mines", "glossybird", "breakout"];

            if (games.includes(appId)) {
                gamesPlayed.add(appId);

                if (gamesPlayed.size >= 3) {
                    unlockAchievement("game_addict");
                }
            }
        }

        function setActiveTask(winId) {
            Object.values(windowState).forEach(w => {
                if (w.taskIcon) w.taskIcon.classList.remove('active');
            });

            if (windowState[winId]?.taskIcon) {
                windowState[winId].taskIcon.classList.add('active');
            }
        }

        let metroBokehInterval = null;

        function startMetroBokeh() {
            stopMetroBokeh(); // evita duplicar

            const player = document.getElementById("musicPlayer");

            metroBokehInterval = setInterval(() => {
                // só cria se estiver na skin metro
                if (!player.classList.contains("skin-metro")) return;

                const bokeh = document.createElement("div");
                bokeh.className = "metro-bokeh";

                // tamanhos pequenos, diferença sutil
                const size = 12 + Math.random() * 10; // 12px → 22px
                bokeh.style.width = size + "px";
                bokeh.style.height = size + "px";

                // posição aleatória
                bokeh.style.left = Math.random() * 100 + "%";
                bokeh.style.top = 40 + Math.random() * 40 + "%";

                // cores Frutiger Metro
                const colors = [
                    "rgba(0,255,255,0.6)",   // cyan
                    "rgba(255,0,255,0.5)",   // magenta
                    "rgba(0,255,180,0.5)",   // verde água
                    "rgba(255,255,0,0.4)"    // amarelo suave
                ];
                bokeh.style.background = colors[Math.floor(Math.random() * colors.length)];

                // duração suave (nem rápido, nem lento)
                const duration = 6 + Math.random() * 4; // 6s → 10s
                bokeh.style.animationDuration = duration + "s";

                player.appendChild(bokeh);

                // remove depois da animação
                setTimeout(() => bokeh.remove(), duration * 1000);

            }, 700); // frequência baixa (orgânico)
        }

        function stopMetroBokeh() {
            clearInterval(metroBokehInterval);
            metroBokehInterval = null;

            document
                .querySelectorAll(".metro-bokeh")
                .forEach(b => b.remove());
        }

        function selectWallpaper(index) {
            setWallpaper(index);

            document
                .querySelectorAll('.wallpaper-item')
                .forEach((el, i) => {
                    el.classList.toggle('active', i === index);
                });

            document.querySelector('.start-wallpaper')
                .classList.remove('open');
        }

        function closeWindow(id) {
            const state = windowState[id];
            const win = document.getElementById(id);
            const appId = state?.app?.id;

            // --- Limpeza de áudio e loops por app ---

            // Music Player: pausa o <audio> antes de remover o DOM
            if (appId === 'music') {
                const audio = document.getElementById(`audio-${id}`);
                if (audio) { audio.pause(); audio.src = ''; }
            }

            // Doogly: limpa sub-apps (Wackender, LCD Fire, GlossyWare)
            if (appId === 'doogly') {
                if (typeof window._fireCleaner === 'function') {
                    window._fireCleaner();
                    window._fireCleaner = null;
                }
                if (typeof window._wackCleaner === 'function') {
                    window._wackCleaner();
                    window._wackCleaner = null;
                }
                if (typeof window._gwCleaner === 'function') {
                    window._gwCleaner();
                    window._gwCleaner = null;
                }
                // Fecha o AudioContext do LCD Fire
                if (typeof fAudioCtx !== 'undefined' && fAudioCtx && fAudioCtx.state !== 'closed') {
                    fAudioCtx.close();
                }
            }

            // Snake: cancela o setInterval
            if (window[`snakeInterval_${id}`]) {
                clearInterval(window[`snakeInterval_${id}`]);
                delete window[`snakeInterval_${id}`];
            }

            // Breakout: cancela o requestAnimationFrame
            if (win?._brAnimId) {
                cancelAnimationFrame(win._brAnimId);
                win._brAnimId = null;
            }

            // Glossy Pong: cancela loop
            if (win?._gpAnimId) {
                cancelAnimationFrame(win._gpAnimId);
                win._gpAnimId = null;
            }
            if (win?._gpKeyDown) { window.removeEventListener('keydown', win._gpKeyDown); }
            if (win?._gpKeyUp) { window.removeEventListener('keyup', win._gpKeyUp); }

            if (win) win.remove();

            if (state?.taskIcon) {
                state.taskIcon.classList.remove('show');
                setTimeout(() => state.taskIcon.remove(), 250);
            }

            delete windowState[id];
        }
        function minimizeWindow(id) {
            const win = document.getElementById(id);
            if (!win) return;

            win.style.display = 'none';
            windowState[id].minimized = true;
            setActiveTask(null);
        }
        function maximizeWindow(id) {
            const win = document.getElementById(id);
            const isMax = win.dataset.maximized === 'true';
            const player = win.querySelector('.music-player');


            if (isMax) {
                win.style.width = win.dataset.prevW || '';
                win.style.height = win.dataset.prevH || '';
                win.style.top = win.dataset.prevTop || '50px';
                win.style.left = win.dataset.prevLeft || '50px';
                win.dataset.maximized = 'false';

                if (player) {
                    player.style.width = '';
                    player.style.height = '';
                    player.style.borderRadius = '';
                    player.classList.remove('is-maximized');
                }
            } else {
                win.dataset.prevW = win.style.width;
                win.dataset.prevH = win.style.height;
                win.dataset.prevTop = win.style.top;
                win.dataset.prevLeft = win.style.left;

                win.style.width = '100%';
                win.style.height = 'calc(100vh - 45px)';
                win.style.top = '0';
                win.style.left = '0';
                win.dataset.maximized = 'true';


                if (player) {
                    player.style.width = '100%';
                    player.style.height = '100%';
                    player.style.borderRadius = '0';
                    player.classList.add('is-maximized');
                }
            }
        }

        // Dragging Logic
        let draggedWin = null;
        let offsetX = 0, offsetY = 0;

        function startDrag(e, id) {
            draggedWin = document.getElementById(id);
            const rect = draggedWin.getBoundingClientRect();
            offsetX = e.clientX - rect.left;
            offsetY = e.clientY - rect.top;
            document.addEventListener('mousemove', dragMove);
            document.addEventListener('mouseup', dragEnd);
        }

        function dragMove(e) {
            if (!draggedWin) return;
            draggedWin.style.left = (e.clientX - offsetX) + 'px';
            draggedWin.style.top = (e.clientY - offsetY) + 'px';
        }

        function dragEnd() {
            draggedWin = null;
            document.removeEventListener('mousemove', dragMove);
            document.removeEventListener('mouseup', dragEnd);
        }

        function toggleWallpaperMenu() {
            document.querySelector('.start-wallpaper')
                .classList.toggle('open');
        }

        function selectWallpaper(index) {
            setWallpaper(index);

            // fecha o menu após escolher
            document.querySelector('.start-wallpaper')
                .classList.remove('open');
        }

        // --- APP CONTENT GENERATOR ---
        function generateAppContent(appId, winId) {
            switch (appId) {
                case 'notepad':
                    return `
<div class="np-wrap" id="np-${winId}">
  <div class="np-menubar">
    <div class="np-menu-root" data-menu="arquivo">
      <span class="np-menu-item">Arquivo</span>
      <div class="np-dropdown">
        <div class="np-dd-item" onclick="npAction('${winId}','new')"><span>Novo</span><span class="np-dd-shortcut">Ctrl+N</span></div>
        <div class="np-dd-item" onclick="npAction('${winId}','open')"><span>Abrir...</span><span class="np-dd-shortcut">Ctrl+O</span></div>
        <div class="np-dd-sep"></div>
        <div class="np-dd-item" onclick="npAction('${winId}','save')"><span>Salvar</span><span class="np-dd-shortcut">Ctrl+S</span></div>
        <div class="np-dd-item" onclick="npAction('${winId}','saveas')"><span>Salvar Como...</span></div>
        <div class="np-dd-sep"></div>
        <div class="np-dd-item" onclick="npAction('${winId}','print')"><span>Imprimir...</span><span class="np-dd-shortcut">Ctrl+P</span></div>
      </div>
    </div>
    <div class="np-menu-root" data-menu="editar">
      <span class="np-menu-item">Editar</span>
      <div class="np-dropdown">
        <div class="np-dd-item" onclick="npAction('${winId}','undo')"><span>Desfazer</span><span class="np-dd-shortcut">Ctrl+Z</span></div>
        <div class="np-dd-sep"></div>
        <div class="np-dd-item" onclick="npAction('${winId}','cut')"><span>Recortar</span><span class="np-dd-shortcut">Ctrl+X</span></div>
        <div class="np-dd-item" onclick="npAction('${winId}','copy')"><span>Copiar</span><span class="np-dd-shortcut">Ctrl+C</span></div>
        <div class="np-dd-item" onclick="npAction('${winId}','paste')"><span>Colar</span><span class="np-dd-shortcut">Ctrl+V</span></div>
        <div class="np-dd-item" onclick="npAction('${winId}','selectall')"><span>Selecionar Tudo</span><span class="np-dd-shortcut">Ctrl+A</span></div>
        <div class="np-dd-sep"></div>
        <div class="np-dd-item" onclick="npAction('${winId}','find')"><span>Localizar...</span><span class="np-dd-shortcut">Ctrl+F</span></div>
        <div class="np-dd-item" onclick="npAction('${winId}','replace')"><span>Substituir...</span><span class="np-dd-shortcut">Ctrl+H</span></div>
        <div class="np-dd-sep"></div>
        <div class="np-dd-item" onclick="npAction('${winId}','time')"><span>Data/Hora</span><span class="np-dd-shortcut">F5</span></div>
      </div>
    </div>
    <div class="np-menu-root" data-menu="formato">
      <span class="np-menu-item">Formatar</span>
      <div class="np-dropdown">
        <div class="np-dd-item np-dd-toggle" id="np-wrap-toggle-${winId}" onclick="npAction('${winId}','wordwrap')"><span>✓ Quebra de Linha</span></div>
        <div class="np-dd-sep"></div>
        <div class="np-dd-item" onclick="npAction('${winId}','font-sm')"><span>Fonte Pequena</span></div>
        <div class="np-dd-item" onclick="npAction('${winId}','font-md')"><span>Fonte Média</span></div>
        <div class="np-dd-item" onclick="npAction('${winId}','font-lg')"><span>Fonte Grande</span></div>
      </div>
    </div>
    <div class="np-menu-root" data-menu="ajuda">
      <span class="np-menu-item">Ajuda</span>
      <div class="np-dropdown">
        <div class="np-dd-item" onclick="npAction('${winId}','about')"><span>Sobre o Bloco de Notas</span></div>
      </div>
    </div>
  </div>

  <div class="np-find-bar" id="np-find-${winId}" style="display:none">
    <span class="np-find-label">Localizar:</span>
    <input class="np-find-input" id="np-find-input-${winId}" type="text" placeholder="Pesquisar...">
    <button class="np-find-btn" onclick="npFindNext('${winId}')">Próximo</button>
    <button class="np-find-btn" onclick="npFindClose('${winId}')">✕</button>
  </div>

  <div class="np-body">
    <textarea class="np-textarea" id="np-ta-${winId}" spellcheck="false" placeholder="Digite aqui..."></textarea>
  </div>

  <div class="np-statusbar">
    <span id="np-pos-${winId}">Ln 1, Col 1</span>
    <span id="np-chars-${winId}" style="margin-left:auto;margin-right:8px">0 caracteres</span>
    <span id="np-words-${winId}">0 palavras</span>
  </div>
</div>`;

                case 'calc':
                    return `
<div class="calc-wrap" id="calc-wrap-${winId}">
  <div class="calc-mode-bar">
    <button class="calc-mode-btn active" id="calc-mode-std-${winId}" onclick="calcSetMode('${winId}','std')">Padrão</button>
    <button class="calc-mode-btn" id="calc-mode-sci-${winId}" onclick="calcSetMode('${winId}','sci')">Científica</button>
  </div>
  <div class="calc-expr" id="calc-expr-${winId}"></div>
  <div class="calc-display" id="calc-disp-${winId}">0</div>
  <div id="calc-sci-panel-${winId}" class="calc-sci-grid" style="display:none">
    ${[
                            ['sin', 'sin('], ['cos', 'cos('], ['tan', 'tan('], ['log', 'log('],
                            ['ln', 'ln('], ['√', 'sqrt('], ['x²', 'sq('], ['π', 'π'],
                            ['e', 'e'], ['(', '('], [')', ')'], ['±', '±'],
                        ].map(([label, val]) =>
                            `<button class="calc-btn calc-btn-sci" onclick="calcInput('${winId}','${val}')">${label}</button>`
                        ).join('')}
  </div>
  <div class="calculator-grid">
    ${[
                            ['C', 'C'], ['<i class="fas fa-delete-left"></i>', '⌫'], ['%', '%'], ['/', '÷'],
                            ['7', '7'], ['8', '8'], ['9', '9'], ['*', '×'],
                            ['4', '4'], ['5', '5'], ['6', '6'], ['-', '-'],
                            ['1', '1'], ['2', '2'], ['3', '3'], ['+', '+'],
                            ['±', '±'], ['0', '0'], ['.', '.'], ['=', '='],
                        ].map(([label, val]) => {
                            let attr = val === '=' ? 'data-func="equals"' : val === 'C' ? 'data-func="clear"' : '';
                            return `<button class="calc-btn" ${attr} onclick="calcInput('${winId}','${val}')">${label}</button>`;
                        }).join('')}
  </div>
</div>`;

                case 'settings':
                    return `
<style>
  .sw-wrap {
    font-family: 'Segoe UI', Tahoma, Geneva, sans-serif;
    font-size: 12px;
    background: #ece9d8;
    border-radius: 5px 5px 3px 3px;
    overflow: hidden;
    animation: sw-enter 0.22s ease-out both;
  }
  @keyframes sw-enter {
    from { opacity: 0; transform: translateY(8px) scale(0.98); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }

  .sw-titlebar {
    background: linear-gradient(180deg, #6191dd 0%, #245ecc 5%, #1a56c4 90%, #1048b0 100%);
    padding: 6px 10px 7px;
    display: flex;
    align-items: center;
    gap: 7px;
  }
  .sw-titlebar-icon {
    width: 15px; height: 15px;
    background: linear-gradient(135deg, #fff 30%, #b8d0f8 100%);
    border-radius: 2px;
    flex-shrink: 0;
    box-shadow: inset 0 1px 2px rgba(0,0,0,0.2);
    position: relative;
  }
  .sw-titlebar-icon::after {
    content: "";
    position: absolute;
    inset: 3px;
    background: #316ac5;
    border-radius: 1px;
  }
  .sw-titlebar-title {
    color: #fff;
    font-size: 11px;
    font-weight: bold;
    text-shadow: 1px 1px 1px rgba(0,0,0,0.5);
    letter-spacing: 0.01em;
  }

  .sw-body {
    padding: 12px 14px 10px;
  }
  .sw-section-label {
    color: #1a4caa;
    font-size: 11px;
    font-weight: bold;
    margin-bottom: 3px;
    letter-spacing: 0.02em;
  }
  .sw-section-rule {
    height: 1px;
    background: linear-gradient(to right, #7ba0d4, transparent);
    margin-bottom: 10px;
  }

  .sw-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
  }
  .sw-card {
    all: unset;
    cursor: pointer;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 5px;
    padding: 5px 4px 4px;
    border: 2px solid transparent;
    border-radius: 3px;
    transition: border-color 0.14s, background 0.14s, transform 0.14s, box-shadow 0.14s;
    animation: sw-card-in 0.3s ease-out both;
  }
  .sw-card:hover {
    background: rgba(49, 106, 197, 0.12);
    border-color: rgba(49, 106, 197, 0.45);
    transform: translateY(-2px);
    box-shadow: 0 3px 8px rgba(0,0,0,0.15);
  }
  .sw-card:active {
    transform: scale(0.96);
    background: rgba(49, 106, 197, 0.22);
    border-color: #316ac5;
  }
  .sw-card:nth-child(1) { animation-delay: 0.06s; }
  .sw-card:nth-child(2) { animation-delay: 0.10s; }
  .sw-card:nth-child(3) { animation-delay: 0.14s; }
  .sw-card:nth-child(4) { animation-delay: 0.18s; }
  .sw-card:nth-child(5) { animation-delay: 0.22s; }
  @keyframes sw-card-in {
    from { opacity: 0; transform: translateY(5px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .sw-card.large {
    grid-column: span 2;
  }

  .sw-thumb {
    width: 100%;
    height: 46px;
    border-radius: 2px;
    overflow: hidden;
    position: relative;
    border: 1px solid rgba(0,0,0,0.3);
    box-shadow: inset 0 0 0 1px rgba(255,255,255,0.15);
  }

  /* ── Thumbnails ── */
  .sw-thumb.holo {
    background: linear-gradient(135deg, #0b0014 0%, #2e003e 30%, #001540 60%, #003366 80%, #00aaff 100%);
  }
  .sw-thumb.holo::before {
    content: "";
    position: absolute; inset: 0;
    background:
      radial-gradient(circle at 30% 35%, rgba(0,200,255,0.55) 0%, transparent 50%),
      radial-gradient(circle at 72% 25%, rgba(255,255,255,0.35) 0%, transparent 45%),
      radial-gradient(circle at 55% 70%, rgba(0,170,255,0.35) 0%, transparent 45%);
    filter: blur(5px);
  }

  .sw-thumb.vista {
    background: linear-gradient(to bottom, #1856b4 0%, #3278d8 35%, #62a8ee 58%, #90cefa 72%);
  }
  .sw-thumb.vista::before {
    content: "";
    position: absolute; inset: 0;
    background: radial-gradient(ellipse 140% 90% at 50% 115%, #68c828 0%, #5cb820 25%, #4ea010 45%, #2e7000 75%, transparent 100%);
  }
  .sw-thumb.vista::after {
    content: "";
    position: absolute; inset: 0;
    background:
      radial-gradient(ellipse 90px 55px at 72% 28%, rgba(255,255,255,0.92), transparent 55%),
      radial-gradient(ellipse 60px 40px at 85% 34%, rgba(255,255,255,0.7), transparent 60%);
  }

  .sw-thumb.dark {
    background: linear-gradient(160deg, #2a2a2a 0%, #121212 50%, #000 100%);
  }
  .sw-thumb.dark::before {
    content: "";
    position: absolute; inset: 0;
    background:
      radial-gradient(circle at 25% 30%, rgba(255,255,255,0.1) 0%, transparent 30%),
      radial-gradient(ellipse 170% 80% at 50% 115%, transparent 46%, rgba(255,255,255,0.13) 48%, transparent 50%);
  }

  .sw-thumb.ubuntu {
    background: linear-gradient(135deg, #a48252 0%, #635134 50%, #3e2b18 100%);
  }
  .sw-thumb.ubuntu::before {
    content: "";
    position: absolute; inset: 0;
    background:
      radial-gradient(ellipse 160% 120% at 110% -20%, transparent 45%, #9b7a48 46%, #9b7a48 70%, transparent 71%),
      radial-gradient(ellipse 150% 120% at -20% 120%, transparent 40%, #765932 41%, #765932 65%, transparent 66%),
      radial-gradient(circle at 70% 25%, rgba(255,190,120,0.45) 0%, transparent 55%);
  }

  .sw-thumb.binbows7 {
    background: linear-gradient(168deg, #092f70 0%, #0c58b8 28%, #1a8aea 50%, #0d5ebc 70%, #061f50 100%);
  }
  .sw-thumb.binbows7::before {
    content: "";
    position: absolute; inset: 0;
    background:
      radial-gradient(ellipse 60% 55% at 14% 92%, rgba(100,185,255,0.65), transparent 55%),
      linear-gradient(to bottom, rgba(255,255,255,0.20) 0%, rgba(255,255,255,0.05) 16%, transparent 40%),
      radial-gradient(ellipse 160% 7% at -18% 92%, rgba(255,255,255,0.22), transparent 52%);
  }
  .sw-thumb.binbows7::after {
    content: "";
    position: absolute;
    width: 26px; height: 26px;
    left: 50%; top: 50%;
    transform: translate(-50%, -55%) rotate(-14deg) skewY(-3deg);
    border-radius: 50%;
    background: conic-gradient(from 0deg, #f5bf00 0deg 90deg, #00a3e0 90deg 180deg, #d95b20 180deg 270deg, #6db320 270deg 360deg);
    box-shadow: 0 0 5px 1px rgba(80,160,255,0.6), inset 0 2px 4px rgba(255,255,255,0.25);
  }

  .sw-name {
    font-size: 10px;
    color: #1a1a1a;
    text-align: center;
    line-height: 1.2;
  }

  .sw-footer {
    background: linear-gradient(180deg, #f4f2ec 0%, #d6d3c8 100%);
    border-top: 1px solid #b4b0a4;
    padding: 5px 14px;
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 10px;
    color: #555;
  }
  .sw-footer-dot {
    width: 7px; height: 7px;
    border-radius: 50%;
    background: radial-gradient(circle at 35% 35%, #6aa8ef, #1a56c4);
    flex-shrink: 0;
  }
</style>

<div class="sw-wrap">
  <div class="sw-titlebar">
    <div class="sw-titlebar-icon"></div>
    <span class="sw-titlebar-title">Propriedades de Vídeo — Plano de Fundo</span>
  </div>

  <div class="sw-body">
    <div class="sw-section-label">Aparência</div>
    <div class="sw-section-rule"></div>

    <div class="sw-grid">
      <button onclick="setWallpaper(0)" class="sw-card">
        <div class="sw-thumb bg-default"></div>
        <span class="sw-name">Holo</span>
      </button>
      <button onclick="setWallpaper(1)" class="sw-card">
        <div class="sw-thumb bg-vista"></div>
        <span class="sw-name">Vista</span>
      </button>
      <button onclick="setWallpaper(2)" class="sw-card">
        <div class="sw-thumb bg-dark"></div>
        <span class="sw-name">Dark</span>
      </button>
      <button onclick="setWallpaper(3)" class="sw-card">
        <div class="sw-thumb bg-ubuntu"></div>
        <span class="sw-name">Ubuntu</span>
      </button>
      <button onclick="setWallpaper(4)" class="sw-card large">
        <div class="sw-thumb binbows7"></div>
        <span class="sw-name">Binbows 7</span>
      </button>
      <button onclick="setWallpaper(5)" class="sw-card large">
        <div class="sw-thumb bg-creative"></div>
        <span class="sw-name">Creative</span>
      </button>
      <button onclick="setWallpaper(6)" class="sw-card large">
        <div class="sw-thumb bg-canada"></div>
        <span class="sw-name">Canada</span>
      </button>
    </div>
  </div>

  <div class="sw-footer">
    <div class="sw-footer-dot"></div>
    Glossows XP &nbsp;&bull;&nbsp; Service Pack 3
  </div>
</div>
`;
                case 'filemanager':
                    return `
<style>
                              .fm-btn {
                                display:flex;align-items:center;justify-content:center;
                                background:linear-gradient(180deg,#e8f0f8,#c8d8ec);
                                border:1px solid #8faac0;border-radius:4px;cursor:pointer;
                                box-shadow:inset 0 1px 0 rgba(255,255,255,0.7);
                                transition:background 0.1s;
                              }
                              .fm-btn:hover {
                                background:linear-gradient(180deg,#d8e8f5,#b8ccdf);
                                border-color:#6a90b0;
                              }
                              .fm-btn:active {
                                background:linear-gradient(180deg,#9ab8d4,#7a9ab8);
                                border-color:#4a7a9a;
                                box-shadow:inset 0 2px 4px rgba(0,0,0,0.25);
                              }
                              .fm-toolbar-btn {
                                display:flex;align-items:center;gap:4px;
                                padding:3px 9px;
                                background:linear-gradient(180deg,#e8f0fa,#c8d8ec);
                                border:1px solid #8faac0;border-radius:3px;cursor:pointer;
                                font-size:11px;color:#1a2a3a;font-family:'Segoe UI',Tahoma,sans-serif;
                                box-shadow:inset 0 1px 0 rgba(255,255,255,0.7);
                                transition:background 0.1s;
                              }
                              .fm-toolbar-btn:hover {
                                background:linear-gradient(180deg,#d8e8f5,#b8ccdf);
                                border-color:#6a90b0;
                              }
                              .fm-toolbar-btn:active {
                                background:linear-gradient(180deg,#9ab8d4,#7a9ab8);
                                border-color:#4a7a9a;
                                box-shadow:inset 0 2px 4px rgba(0,0,0,0.25);
                                color:#fff;
                              }
                              .fm-menu-item {
                                padding:3px 8px;border-radius:3px;cursor:pointer;
                                color:#1a1a1a;font-size:12px;border:1px solid transparent;
                                transition:background 0.1s;
                                font-family:'Segoe UI',Tahoma,sans-serif;
                              }
                              .fm-menu-item:hover {
                                background:linear-gradient(180deg,#d0e8f8,#bcd4ea);
                                border-color:#8faac0;
                              }
                              .fm-menu-item:active {
                                background:linear-gradient(180deg,#9ab8d4,#7a9ab8);
                                border-color:#4a7a9a;
                                box-shadow:inset 0 2px 4px rgba(0,0,0,0.2);
                                color:#fff;
                              }
                              .fm-menu-item.active-menu {
                                background:linear-gradient(180deg,#e0ecf8,#cddcec);
                                border-color:#8faac0;
                              }
                              .fm-nav-item {
                                display:flex;align-items:center;gap:6px;
                                padding:4px 10px;cursor:pointer;
                                border-radius:3px;margin:1px 4px;
                                border:1px solid transparent;
                                transition:background 0.1s;
                              }
                              .fm-nav-item:hover {
                                background:linear-gradient(180deg,#d8eaf8,#c8daec);
                                border-color:#9abcd4 !important;
                              }
                              .fm-nav-item:active {
                                background:linear-gradient(180deg,#9ab8d4,#7a9ab8);
                                box-shadow:inset 0 2px 4px rgba(0,0,0,0.2);
                              }
                              .fm-file-row {
                                display:grid;
                                grid-template-columns: minmax(160px,3fr) 120px 120px 100px;
                                padding:1px 8px;
                                cursor:pointer;
                                border-radius:2px;
                                margin:1px 2px;
                                border:1px solid transparent;
                                transition:background 0.1s;
                              }
                              .fm-file-row:hover {
                                background:linear-gradient(180deg,#ddeef8,#cce0f0) !important;
                                border-color:#9abcd4 !important;
                              }
                              .fm-file-row:active {
                                background:linear-gradient(180deg,#9ab8d4,#7a9ab8) !important;
                                border-color:#4a7a9a !important;
                              }
                              .fm-col-header {
                                padding:4px 6px;font-size:11px;color:#1a2a3a;font-weight:600;cursor:pointer;
                                display:flex;align-items:center;gap:4px;
                                transition:background 0.1s;
                              }
                              .fm-col-header:hover {
                                background:rgba(255,255,255,0.4);
                              }
                              .fm-col-header:active {
                                background:rgba(0,0,0,0.1);
                              }
</style>

<div style="
                              font-family: 'Segoe UI', Tahoma, sans-serif;
                              font-size: 12px;
                              width: 100%;
                              height: 100%;
                              aspect-ratio: 5 / 4;
                              max-height: 92vh;
                              min-width: 650px;
                              max-width: 1100px;
                              display: flex;
                              flex-direction: column;
                              background: #f0f0f0;
                              border: 1px solid #7a8a9a;
                              box-shadow: 0 4px 24px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.8);
                              border-radius: 4px;
                              overflow: hidden;
                              color: #1a1a1a;
">

                              <!-- Title Bar -->
                              <div style="
                                background: linear-gradient(180deg, #cfd9e8 0%, #b4c5d8 40%, #9eb3cc 60%, #b0c4d9 100%);
                                border-bottom: 1px solid #7a8a9a;
                                padding: 6px 8px 4px;
                                display: flex;
                                align-items: center;
                                gap: 6px;
                                box-shadow: inset 0 1px 0 rgba(255,255,255,0.7);
                              ">
                                <div style="display:flex;gap:3px;margin-right:4px;">
                                  <div style="width:13px;height:13px;border-radius:50%;background:linear-gradient(180deg,#f08080,#c0392b);border:1px solid #a93226;box-shadow:inset 0 1px 0 rgba(255,255,255,0.4);cursor:default;"></div>
                                  <div style="width:13px;height:13px;border-radius:50%;background:linear-gradient(180deg,#f5d76e,#d4a017);border:1px solid #b8860b;box-shadow:inset 0 1px 0 rgba(255,255,255,0.4);cursor:default;"></div>
                                  <div style="width:13px;height:13px;border-radius:50%;background:linear-gradient(180deg,#82e0aa,#27ae60);border:1px solid #1e8449;box-shadow:inset 0 1px 0 rgba(255,255,255,0.4);cursor:default;"></div>
                                </div>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style="flex-shrink:0">
                                  <path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" fill="#FCD34D" stroke="#F59E0B" stroke-width="1"/>
                                </svg>
                                <span style="font-size:12px;font-weight:600;color:#2c3e50;">Desktop — Explorador de Arquivos</span>
                                <div style="margin-left:auto;display:flex;align-items:center;background:rgba(255,255,255,0.55);border:1px solid #9aadbe;border-radius:14px;padding:2px 8px;gap:4px;box-shadow:inset 0 1px 2px rgba(0,0,0,0.12);">
                                  <svg width="11" height="11" fill="none" stroke="#7a8fa0" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                                  <span style="color:#8a9aaa;font-size:11px;">Pesquisar em Desktop</span>
                                </div>
                              </div>

                              <!-- Menu Bar -->
                              <div style="
                                background: linear-gradient(180deg, #e8eef5 0%, #dce5ef 100%);
                                border-bottom: 1px solid #b8c8d8;
                                padding: 2px 6px;
                                display: flex;
                                gap: 2px;
                              ">
                                ${['Arquivo', 'Editar', 'Exibir', 'Ferramentas', 'Ajuda'].map((m, i) => `
                                <div class="fm-menu-item ${i === 0 ? 'active-menu' : ''}">${m}</div>
                                `).join('')}
                              </div>

                              <!-- Toolbar -->
                              <div style="
                                background: linear-gradient(180deg, #dce8f5 0%, #c8d8ec 50%, #bccfe6 100%);
                                border-bottom: 1px solid #9ab0c8;
                                padding: 4px 6px;
                                display: flex;
                                align-items: center;
                                gap: 2px;
                                box-shadow: inset 0 1px 0 rgba(255,255,255,0.6), 0 1px 2px rgba(0,0,0,0.08);
                              ">
                                <button class="fm-btn" style="width:26px;height:24px;">
                                  <svg width="12" height="12" fill="none" stroke="#2c5f8a" stroke-width="2.5" viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>
                                </button>
                                <button class="fm-btn" style="width:26px;height:24px;opacity:0.5;">
                                  <svg width="12" height="12" fill="none" stroke="#2c5f8a" stroke-width="2.5" viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg>
                                </button>
                                <button class="fm-btn" style="width:26px;height:24px;">
                                  <svg width="12" height="12" fill="none" stroke="#2c5f8a" stroke-width="2" viewBox="0 0 24 24"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 014-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 01-4 4H3"/></svg>
                                </button>

                                <div style="width:1px;height:20px;background:#9ab0c8;margin:0 4px;"></div>

                                <!-- Breadcrumb -->
                                <div style="
                                  flex:1;
                                  background:rgba(255,255,255,0.65);
                                  border:1px solid #8faac0;
                                  border-radius:3px;
                                  padding:3px 8px;
                                  display:flex;
                                  align-items:center;
                                  gap:4px;
                                  box-shadow:inset 0 1px 3px rgba(0,0,0,0.12);
                                  font-size:12px;
                                ">
                                  <svg width="13" height="13" fill="#FCD34D" stroke="#F59E0B" stroke-width="1" viewBox="0 0 24 24"><path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7z"/></svg>
                                  <span style="color:#336699;font-weight:600;">Computador</span>
                                  <svg width="8" height="8" fill="none" stroke="#7a8a9a" stroke-width="2" viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg>
                                  <span style="color:#336699;font-weight:600;">Disco Local (C:)</span>
                                  <svg width="8" height="8" fill="none" stroke="#7a8a9a" stroke-width="2" viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg>
                                  <span style="color:#1a1a1a;">Desktop</span>
                                </div>

                                <div style="width:1px;height:20px;background:#9ab0c8;margin:0 4px;"></div>

                                ${[
                            { label: 'Organizar', hasArrow: true },
                            { label: 'Modos de Exibição', hasArrow: true },
                            { label: 'Salvar Pesquisa', hasArrow: false },
                        ].map(b => `
                                <button class="fm-toolbar-btn">
                                  ${b.label}
                                  ${b.hasArrow ? '<svg width="8" height="8" fill="#4a5a6a" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>' : ''}
                                </button>
                                `).join('')}
                              </div>

                              <!-- Body -->
                              <div style="display:flex;flex:1;overflow:hidden;">

                                <!-- Navigation Pane -->
                                <div style="
                                  width:170px;
                                  background:linear-gradient(180deg,#e8eef8 0%,#dce5f0 100%);
                                  border-right:1px solid #b0c0d0;
                                  overflow-y:auto;
                                  padding:6px 0;
                                  flex-shrink:0;
                                ">
                                  <div style="padding:4px 10px 2px;font-size:11px;font-weight:700;color:#336699;text-transform:uppercase;letter-spacing:0.5px;">Favoritos</div>
                                  ${[
                            { name: 'Área de Trabalho', icon: 'desktop', active: true },
                            { name: 'Downloads', icon: 'down' },
                            { name: 'Locais Recentes', icon: 'clock' },
                        ].map(item => `
                                  <div class="fm-nav-item" style="
                                    background:${item.active ? 'linear-gradient(180deg,#cce0f5,#b8d0ea)' : 'transparent'};
                                    border:${item.active ? '1px solid #7aaacf' : '1px solid transparent'};
                                    box-shadow:${item.active ? 'inset 0 1px 0 rgba(255,255,255,0.5)' : 'none'};
                                  ">
                                    ${item.icon === 'desktop' ? '<svg width="14" height="14" fill="none" stroke="#336699" stroke-width="2" viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>' : item.icon === 'down' ? '<svg width="14" height="14" fill="none" stroke="#336699" stroke-width="2" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>' : '<svg width="14" height="14" fill="none" stroke="#336699" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>'}
                                    <span style="font-size:12px;color:${item.active ? '#1a3a5a' : '#2a3a4a'};">${item.name}</span>
                                  </div>
                                  `).join('')}

                                  <div style="padding:10px 10px 2px;font-size:11px;font-weight:700;color:#336699;text-transform:uppercase;letter-spacing:0.5px;">Bibliotecas</div>
                                  ${['Documentos', 'Imagens', 'Músicas', 'Vídeos'].map(name => `
                                  <div class="fm-nav-item">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" fill="#FCD34D" stroke="#F59E0B" stroke-width="1"/></svg>
                                    <span style="font-size:12px;color:#2a3a4a;">${name}</span>
                                  </div>
                                  `).join('')}

                                  <div style="padding:10px 10px 2px;font-size:11px;font-weight:700;color:#336699;text-transform:uppercase;letter-spacing:0.5px;">Computador</div>
                                  ${['Disco Local (C:)', 'DVD RW (D:)'].map(name => `
                                  <div class="fm-nav-item">
                                    <svg width="14" height="14" fill="none" stroke="#336699" stroke-width="2" viewBox="0 0 24 24"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>
                                    <span style="font-size:12px;color:#2a3a4a;">${name}</span>
                                  </div>
                                  `).join('')}
                                </div>

                                <!-- Main content area -->
                                <div style="display:flex;flex-direction:column;flex:1;overflow:hidden;">

                                  <!-- Column Headers -->
                                  <div style="
                                    display:grid;
                                    grid-template-columns: minmax(160px,3fr) 120px 120px 100px;
                                    background:linear-gradient(180deg,#dce8f5,#c8d8ec);
                                    border-bottom:1px solid #9ab0c8;
                                    padding:0 8px;
                                    flex-shrink:0;
                                  ">
                                    ${['Nome', 'Data de modificação', 'Tipo', 'Tamanho'].map((h, i) => `
                                    <div class="fm-col-header" style="border-right:${i < 3 ? '1px solid #b0c4d8' : 'none'};">
                                      ${h}
                                      ${i === 0 ? '<svg width="8" height="8" fill="#4a6a8a" viewBox="0 0 24 24"><path d="M12 5l7 7H5z"/></svg>' : ''}
                                    </div>
                                    `).join('')}
                                  </div>

                                  <!-- File List -->
                                  <div style="flex:1;overflow-y:auto;background:#fff;">
                                    ${[
                            { name: 'Projetos', date: '21/01/2024 18:41', type: 'Pasta de arquivo', size: '', icon: 'folder', color: '#FCD34D', stroke: '#F59E0B', selected: false },
                            { name: 'Fotos 2024', date: '21/01/2024 18:41', type: 'Pasta de arquivo', size: '', icon: 'folder', color: '#FCD34D', stroke: '#F59E0B', selected: false },
                            { name: 'Currículo.txt', date: '21/01/2024 18:41', type: 'Documento de Texto', size: '14 KB', icon: 'txt', color: '#E0F2FE', stroke: '#38BDF8', selected: true },
                            { name: 'Férias.jpg', date: '20/01/2024 10:12', type: 'Imagem JPEG', size: '3,2 MB', icon: 'img', color: '#F3E8FF', stroke: '#C084FC', selected: false },
                            { name: 'Contrato.pdf', date: '18/01/2024 09:30', type: 'Adobe Acrobat', size: '842 KB', icon: 'pdf', color: '#FEE2E2', stroke: '#F87171', selected: false },
                            { name: 'Backup.zip', date: '15/01/2024 22:05', type: 'Arquivo ZIP', size: '1,4 GB', icon: 'zip', color: '#D1FAE5', stroke: '#34D399', selected: false },
                            { name: 'Playlist.mp3', date: '10/01/2024 16:47', type: 'Arquivo de Áudio', size: '6,7 MB', icon: 'mp3', color: '#FFF7ED', stroke: '#FB923C', selected: false },
                            { name: 'Arquivo', date: '05/01/2024 12:00', type: 'Pasta de arquivo', size: '', icon: 'folder', color: '#FCD34D', stroke: '#F59E0B', selected: false },
                        ...fsRows(),
].map((file, idx) => `
                                    <div class="fm-file-row" ${file.note ? `data-note="${file.name}" title="Duplo clique abre, botão direito exclui"` : ''} style="
                                      background:${file.selected ? 'linear-gradient(180deg,#cce0f5,#b8d0ea)' : idx % 2 === 0 ? '#fff' : '#f5f9ff'};
                                      border:${file.selected ? '1px solid #7aaacf' : '1px solid transparent'};
                                      box-shadow:${file.selected ? 'inset 0 1px 0 rgba(255,255,255,0.5)' : 'none'};
                                    ">
                                      <div style="display:flex;align-items:center;gap:6px;padding:3px 4px;">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" style="flex-shrink:0">
                                          ${file.icon === 'folder' ? `<path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" fill="${file.color}" stroke="${file.stroke}" stroke-width="1"/>` : ''}
                                          ${file.icon === 'txt' ? `<rect x="4" y="2" width="16" height="20" rx="2" fill="${file.color}" stroke="${file.stroke}" stroke-width="1"/><line x1="8" y1="8" x2="16" y2="8" stroke="${file.stroke}" stroke-width="1.5"/><line x1="8" y1="11" x2="16" y2="11" stroke="${file.stroke}" stroke-width="1.5"/><line x1="8" y1="14" x2="12" y2="14" stroke="${file.stroke}" stroke-width="1.5"/>` : ''}
                                          ${file.icon === 'img' ? `<rect x="3" y="3" width="18" height="18" rx="2" fill="${file.color}" stroke="${file.stroke}" stroke-width="1"/><circle cx="8" cy="9" r="2" fill="${file.stroke}"/><path d="M3 16l5-5 4 4 3-3 6 6" fill="none" stroke="${file.stroke}" stroke-width="1.2"/>` : ''}
                                          ${file.icon === 'pdf' ? `<rect x="4" y="2" width="16" height="20" rx="2" fill="${file.color}" stroke="${file.stroke}" stroke-width="1"/><rect x="4" y="14" width="16" height="8" rx="0" fill="${file.stroke}" opacity="0.5"/><line x1="7" y1="7" x2="17" y2="7" stroke="${file.stroke}" stroke-width="1.5"/><line x1="7" y1="10" x2="17" y2="10" stroke="${file.stroke}" stroke-width="1.5"/>` : ''}
                                          ${file.icon === 'zip' ? `<rect x="4" y="2" width="16" height="20" rx="2" fill="${file.color}" stroke="${file.stroke}" stroke-width="1"/><rect x="10" y="2" width="4" height="12" fill="${file.stroke}" opacity="0.4" stroke="${file.stroke}" stroke-width="0.5"/>` : ''}
                                          ${file.icon === 'mp3' ? `<rect x="4" y="2" width="16" height="20" rx="2" fill="${file.color}" stroke="${file.stroke}" stroke-width="1"/><circle cx="12" cy="14" r="4" fill="${file.stroke}" opacity="0.3" stroke="${file.stroke}" stroke-width="1"/><circle cx="12" cy="14" r="1.5" fill="${file.stroke}"/>` : ''}
                                        </svg>
                                        <span style="font-size:12px;color:${file.selected ? '#0a2a4a' : '#1a1a1a'};font-weight:${file.selected ? '600' : '400'};">${file.name}</span>
                                      </div>
                                      <div style="padding:4px 6px;font-size:11px;color:#4a5a6a;display:flex;align-items:center;">${file.date}</div>
                                      <div style="padding:4px 6px;font-size:11px;color:#4a5a6a;display:flex;align-items:center;">${file.type}</div>
                                      <div style="padding:4px 6px;font-size:11px;color:#4a5a6a;display:flex;align-items:center;justify-content:flex-end;">${file.size}</div>
                                    </div>
                                    `).join('')}
                                  </div>

                                </div>

                                <!-- Details Pane -->
                                <div style="
                                  width:160px;
                                  background:linear-gradient(180deg,#dce8f5 0%,#ccd8ec 100%);
                                  border-left:1px solid #b0c0d0;
                                  display:flex;
                                  flex-direction:column;
                                  flex-shrink:0;
                                  overflow:hidden;
                                ">
                                  <div style="padding:8px;border-bottom:1px solid #b0c0d0;background:linear-gradient(180deg,#c8d8ec,#b8ccdf);box-shadow:inset 0 1px 0 rgba(255,255,255,0.5);">
                                    <div style="font-size:11px;font-weight:700;color:#1a2a3a;margin-bottom:4px;">Currículo.txt</div>
                                    <div style="display:flex;justify-content:center;padding:8px 0;">
                                      <svg width="52" height="52" viewBox="0 0 24 24" fill="none">
                                        <rect x="4" y="2" width="16" height="20" rx="2" fill="#E0F2FE" stroke="#38BDF8" stroke-width="1"/>
                                        <line x1="8" y1="8" x2="16" y2="8" stroke="#7DD3FC" stroke-width="1.5"/>
                                        <line x1="8" y1="11" x2="16" y2="11" stroke="#7DD3FC" stroke-width="1.5"/>
                                        <line x1="8" y1="14" x2="12" y2="14" stroke="#7DD3FC" stroke-width="1.5"/>
                                      </svg>
                                    </div>
                                  </div>
                                  <div style="padding:8px;display:flex;flex-direction:column;gap:6px;">
                                    ${[
                            ['Tipo', 'Documento de Texto'],
                            ['Tamanho', '14 KB'],
                            ['Modificado', '21/01/2024'],
                            ['Criado', '15/01/2024'],
                            ['Atributos', 'A'],
                        ].map(([k, v]) => `
                                    <div>
                                      <div style="font-size:10px;font-weight:700;color:#336699;text-transform:uppercase;letter-spacing:0.3px;">${k}</div>
                                      <div style="font-size:11px;color:#1a2a3a;">${v}</div>
                                    </div>
                                    `).join('')}
                                  </div>
                                </div>

                              </div>

                              <!-- Status Bar -->
                              <div style="
                                background:linear-gradient(180deg,#d8e4f0,#c8d8ec);
                                border-top:1px solid #9ab0c8;
                                padding:3px 10px;
                                display:flex;
                                align-items:center;
                                justify-content:space-between;
                                box-shadow:inset 0 1px 0 rgba(255,255,255,0.5);
                              ">
                                <span style="font-size:11px;color:#2a3a4a;">${8 + fsRows().length} itens</span>
                                <span style="font-size:11px;color:#2a3a4a;">Estado: <strong>1 arquivo selecionado — 14 KB</strong></span>
                              </div>

</div>`;

                case 'doogly':
                    return `
                                    <div class="flex flex-col h-full" style="background:#f8f9fa; font-family: Arial, sans-serif;">

                                        <!-- Barra superior estilo navegador -->
                                        <div style="display:flex; align-items:center; gap:6px; padding:6px 10px; background:#f1f3f4; border-bottom:1px solid #dadce0;">

                                            <!-- Botão Home -->
                                            <button
                                                onclick="goHome()"
                                                title="Página inicial"
                                                style="width:32px; height:32px; border-radius:50%; border:none; background:transparent; cursor:pointer; display:flex; align-items:center; justify-content:center;"
                                                onmouseover="this.style.background='#e8eaed'"
                                                onmouseout="this.style.background='transparent'"
                                            >
                                                <i class="fa-solid fa-house" style="color:#9aa0a6; font-size:16px;"></i>
                                            </button>

                                            <!-- Botão Recarregar -->
                                            <button
                                                onclick="focusDooglySearch()"
                                                title="Recarregar"
                                                style="width:32px; height:32px; border-radius:50%; border:none; background:transparent; cursor:pointer; display:flex; align-items:center; justify-content:center;"
                                                onmouseover="this.style.background='#e8eaed'"
                                                onmouseout="this.style.background='transparent'"
                                            >
                                                <i class="fa-solid fa-rotate-right" style="color:#9aa0a6; font-size:16px;"></i>
                                            </button>

                                            <!-- Barra de endereço -->
                                            <div style="flex:1; display:flex; align-items:center; background:white; border:1px solid #dadce0; border-radius:20px; padding:4px 14px; gap:8px; font-size:13px; cursor:text;"
                                                onclick="focusDooglySearch()">

                                                <i class="fa-solid fa-lock" style="color:#9aa0a6; font-size:12px;"></i>
                                                <span style="color:#202124;">doogly.com</span>
                                            </div>
                                        </div>

                                        <!-- Conteúdo principal -->
                                        <div id="doogly-content"
                                            style="flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:24px; background:#f8f9fa; padding-bottom:80px;">

                                            <!-- Logo -->
                                            <div style="user-select:none;">
                                                <img id="doogly-logo" alt="Doogly" src="data:image/jpeg;base64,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">
                                            </div>

                                            <!-- Caixa de pesquisa -->
                                            <div style="display:flex; flex-direction:column; align-items:center; gap:14px; width:100%; max-width:580px; padding:0 20px;">

                                                <div style="width:100%; display:flex; align-items:center; background:white; border:1px solid #dfe1e5; border-radius:24px; padding:10px 16px; gap:12px; box-shadow:0 1px 6px rgba(32,33,36,.1);"
                                                    onmouseover="this.style.boxShadow='0 1px 10px rgba(32,33,36,.2)'"
                                                    onmouseout="this.style.boxShadow='0 1px 6px rgba(32,33,36,.1)'">

                                                    <i class="fa-solid fa-magnifying-glass" style="color:#9aa0a6; font-size:16px;"></i>

                                                    <input
                                                        id="doogly-search"
                                                        type="text"
                                                        placeholder="Pesquise no Doogly ou digite um URL"
                                                        style="flex:1; border:none; outline:none; font-size:16px; color:#202124; background:transparent; font-family:Arial,sans-serif;"
                                                        onkeydown="if(event.key==='Enter') handleDooglySearch()"
                                                    >

                                                    <i class="fa-solid fa-microphone"
                                                       title="Pesquisa por voz"
                                                       style="color:#9aa0a6; font-size:16px; cursor:pointer;"></i>
                                                </div>

                                                <!-- Botões -->
                                                <div style="display:flex; gap:12px;">

                                                    <button
                                                        onclick="handleDooglySearch()"
                                                        style="padding:10px 22px; background:#f8f9fa; border:1px solid #f8f9fa; border-radius:4px; font-size:14px; color:#3c4043; cursor:pointer;"
                                                        onmouseover="this.style.border='1px solid #dadce0'; this.style.background='#f1f3f4'; this.style.boxShadow='0 1px 1px rgba(0,0,0,.1)'"
                                                        onmouseout="this.style.border='1px solid #f8f9fa'; this.style.background='#f8f9fa'; this.style.boxShadow='none'"
                                                    >
                                                        Pesquisar Doogly
                                                    </button>

                                                    <button
                                                        onclick="handleDooglyLucky()"
                                                        style="padding:10px 22px; background:#f8f9fa; border:1px solid #f8f9fa; border-radius:4px; font-size:14px; color:#3c4043; cursor:pointer;"
                                                        onmouseover="this.style.border='1px solid #dadce0'; this.style.background='#f1f3f4'; this.style.boxShadow='0 1px 1px rgba(0,0,0,.1)'"
                                                        onmouseout="this.style.border='1px solid #f8f9fa'; this.style.background='#f8f9fa'; this.style.boxShadow='none'"
                                                    >
                                                        Estou com sorte
                                                    </button>

                                                </div>
                                            </div>

                                            <!-- Idiomas -->
                                            <div style="font-size:13px; color:#70757a;">
                                                Doogly oferecido em:
                                                <a href="#" style="color:#1a0dab; text-decoration:none;"
                                                   onmouseover="this.style.textDecoration='underline'"
                                                   onmouseout="this.style.textDecoration='none'">Português</a>
                                                &nbsp;
                                                <a href="#" style="color:#1a0dab; text-decoration:none;"
                                                   onmouseover="this.style.textDecoration='underline'"
                                                   onmouseout="this.style.textDecoration='none'">English</a>
                                            </div>
                                        </div>

                                        <!-- Rodapé -->
                                        <div style="background:#f2f2f2; border-top:1px solid #e4e4e4; padding:12px 24px; display:flex; justify-content:space-between; font-size:13px; color:#70757a;">
                                            <div style="display:flex; gap:20px;">
                                                <span>Glossows XP © 2025</span>
                                            </div>
                                            <div style="display:flex; gap:20px;">
                                                <a href="#" style="color:#70757a; text-decoration:none;"
                                                   onmouseover="this.style.textDecoration='underline'"
                                                   onmouseout="this.style.textDecoration='none'">Privacidade</a>
                                                <a href="#" style="color:#70757a; text-decoration:none;"
                                                   onmouseover="this.style.textDecoration='underline'"
                                                   onmouseout="this.style.textDecoration='none'">Termos</a>
                                                <a href="#" style="color:#70757a; text-decoration:none;"
                                                   onmouseover="this.style.textDecoration='underline'"
                                                   onmouseout="this.style.textDecoration='none'">Configurações</a>
                                            </div>
                                        </div>

                                    </div>
`;
                case 'glossplay':
                    return `
<div class="glossplay skin-gp-default" id="glossplay-${winId}">
    <div class="gp-header">
        <span class="gp-logo"><i class="fas fa-film" style="margin-right:6px;font-size:11px"></i>GlossPlay</span>
        <span class="gp-nowplaying" id="gp-title-${winId}">Nenhum vídeo carregado</span>
        <div class="gp-skins-wrap">
            <button class="gp-skin-btn" onclick="gpToggleSkins('${winId}')">Skins ▾</button>
            <div class="gp-skins-menu" id="gp-skins-${winId}">
                <button onclick="gpSetSkin('skin-gp-default', '${winId}')">
                    <span class="gp-skin-thumb gp-thumb-default"></span>Aero
                </button>
                <button onclick="gpSetSkin('skin-gp-cinema', '${winId}')">
                    <span class="gp-skin-thumb gp-thumb-cinema"></span>Cinema
                </button>
                <button onclick="gpSetSkin('skin-gp-aquarium', '${winId}')">
                    <span class="gp-skin-thumb gp-thumb-aquarium"></span>Aqua
                </button>
                <button onclick="gpSetSkin('skin-gp-country', '${winId}')">
    <span class="gp-skin-thumb gp-thumb-country"></span>Country
</button>
            </div>
        </div>
    </div>
    <div class="gp-video-area">
        <video id="gp-video-${winId}" class="gp-video"></video>
        <div class="gp-placeholder" id="gp-placeholder-${winId}">
            <div class="gp-center-logo">
                <i class="fas fa-film gp-film-icon"></i>
                <div class="gp-empty-text">Nenhum vídeo disponível</div>
                <div class="gp-empty-sub">Adicione arquivos .mp4 na pasta videos/</div>
            </div>
        </div>
    </div>
    <div class="gp-controls">
        <div class="gp-seekbar-area">
            <div class="gp-seekbar" id="gp-seekbar-${winId}" onclick="gpSeek(event, '${winId}')">
                <div class="gp-seekfill" id="gp-seekfill-${winId}"></div>
                <div class="gp-seekthumb" id="gp-seekthumb-${winId}"></div>
            </div>
            <div class="gp-time">
                <span id="gp-current-${winId}">0:00</span>
                <span id="gp-duration-${winId}">0:00</span>
            </div>
        </div>
        <div class="gp-btnrow">
            <button class="gp-btn" onclick="gpPrev('${winId}')"><i class="fas fa-backward"></i></button>
            <button class="gp-btn gp-playbtn" id="gp-play-${winId}" onclick="gpTogglePlay('${winId}')"><i class="fas fa-play"></i></button>
            <button class="gp-btn" onclick="gpNext('${winId}')"><i class="fas fa-forward"></i></button>
            <div class="gp-vol-area">
                <i class="fas fa-volume-up gp-volich"></i>
                <input type="range" class="gp-volume" id="gp-vol-${winId}"
                       min="0" max="1" step="0.05" value="1"
                       oninput="gpVol(this, '${winId}')">
            </div>
            <button class="gp-btn gp-fs-btn" onclick="gpFullscreen('${winId}')"><i class="fas fa-expand"></i></button>
        </div>
    </div>
</div>`;

                case 'breakout':
                    return `
<div class="flex flex-col h-full" style="
        background:linear-gradient(180deg,#06070a,#05060a);
        font-family:'Segoe UI',system-ui,sans-serif;
        color:#e6f7ff;
">

<!-- HUD -->
<div style="
        display:flex;
        align-items:center;
        gap:10px;
        padding:6px 12px;
        background:linear-gradient(180deg,#121b28,#0b121c);
        border-bottom:1px solid #1c2a3b;
        flex-shrink:0;
        box-shadow:0 3px 12px rgba(0,0,0,.6);
">

<div style="
        background:linear-gradient(180deg,#0c1b2b,#071420);
        padding:4px 12px;
        border-radius:12px;
        font-size:11px;
        border:1px solid #1b3146;
        box-shadow:inset 0 0 8px rgba(255,255,255,.04);
">
Vidas <b id="br-lives-${winId}">3</b>
</div>

<div style="
        background:linear-gradient(180deg,#0c1b2b,#071420);
        padding:4px 12px;
        border-radius:12px;
        font-size:11px;
        border:1px solid #1b3146;
        box-shadow:inset 0 0 8px rgba(255,255,255,.04);
">
Fase <b id="br-level-${winId}">1</b>/5
</div>

<div style="
        background:linear-gradient(180deg,#0c1b2b,#071420);
        padding:4px 12px;
        border-radius:12px;
        font-size:11px;
        border:1px solid #1b3146;
        box-shadow:inset 0 0 8px rgba(255,255,255,.04);
">
Pontos <b id="br-score-${winId}">0</b>
</div>

<button onclick="initBreakout('${winId}')"
style="
        margin-left:auto;
        background:linear-gradient(180deg,#2c86b3,#0c4c6e);
        border:1px solid #2f6f95;
        padding:4px 12px;
        border-radius:9px;
        color:#eaffff;
        cursor:pointer;
        font-size:11px;
        box-shadow:
            inset 0 1px 0 rgba(255,255,255,.25),
            0 4px 12px rgba(0,0,0,.7);
        transition:all .15s ease;
"
onmouseover="this.style.filter='brightness(1.1)'"
onmouseout="this.style.filter='brightness(1)'"
>
↺ Reiniciar
</button>

</div>

<!-- Canvas -->
<div style="
        flex:1;
        display:flex;
        align-items:center;
        justify-content:center;
        background:radial-gradient(circle at center,#05131a,#02070b);
        overflow:hidden;
">

<canvas id="br-canvas-${winId}" width="520" height="370"
style="
        border-radius:14px;
        cursor:none;
        background:linear-gradient(180deg,#03131b 0%,#021017 45%,#000 100%);
        border:1px solid #10283a;
        box-shadow:
            0 18px 45px rgba(0,0,0,.95),
            inset 0 0 40px rgba(0,180,255,.04),
            inset 0 8px 30px rgba(255,255,255,.03);
">
</canvas>

</div>

<!-- Poderes ativos -->
<div id="br-powers-${winId}"
style="
        display:flex;
        gap:6px;
        padding:5px 10px;
        background:linear-gradient(180deg,#121b28,#0b121c);
        border-top:1px solid #1c2a3b;
        min-height:26px;
        flex-wrap:wrap;
        align-items:center;
        flex-shrink:0;
">
</div>

</div>`;
                case 'paint':

                    const colors = [
                        '#000000', '#808080', '#800000', '#808000', '#008000', '#008080', '#000080', '#800080',
                        '#808040', '#004040', '#0080ff', '#004080', '#8000ff', '#804000',
                        '#ffffff', '#c0c0c0', '#ff0000', '#ffff00', '#00ff00', '#00ffff', '#0000ff', '#ff00ff',
                        '#ffff80', '#00ff80', '#80ffff', '#8080ff', '#ff80ff', '#ff8040'
                    ];

                    return `
                                                    <div class="paint-98 h-full flex flex-col select-none" id="paint-root-${winId}" style="font-family: sans-serif; background: #c0c0c0;">
                                                        <!-- Barra de Menu Superior -->
                                                        <div class="paint-menu flex gap-3 px-2 py-1 text-sm border-b border-gray-400 bg-[#c0c0c0]">
                                                            <span class="hover:bg-blue-800 hover:text-white px-1 cursor-default">File</span>
                                                            <span class="hover:bg-blue-800 hover:text-white px-1 cursor-default" id="btn-undo-${winId}">Undo (Ctrl+Z)</span>
                                                            <span class="hover:bg-blue-800 hover:text-white px-1 cursor-default" id="btn-clear-${winId}">Clear</span>
                                                            <span class="hover:bg-blue-800 hover:text-white px-1 cursor-default" id="btn-download-${winId}">Save</span>
                                                        </div>

                                                        <div class="flex flex-1 overflow-hidden">
                                                            <!-- Toolbar Lateral -->
                                                            <div class="paint-toolbar bg-[#c0c0c0] p-1 flex flex-col gap-1 border-r border-white shadow-[inset_-1px_-1px_#808080]">
                                                                <button class="paint-btn active p-1 border shadow-sm" data-tool="pen" title="Pencil (P)">
                            <i class="fas fa-pen"></i>
</button>

<button class="paint-btn p-1 border shadow-sm" data-tool="eraser" title="Eraser (E)">
                            <i class="fas fa-eraser"></i>
</button>

<button class="paint-btn p-1 border shadow-sm" data-tool="fill" title="Fill (F)">
                            <i class="fas fa-fill-drip"></i>
</button>

<button class="paint-btn p-1 border shadow-sm text-lg" data-tool="rect" title="Rectangle (R)">
                            <i class="far fa-square"></i>
</button>

<button class="paint-btn p-1 border shadow-sm text-lg" data-tool="circle" title="Circle (C)">
                            <i class="far fa-circle"></i>
</button>

                                                                <div class="mt-4 flex flex-col items-center gap-1 border-t border-gray-500 pt-2">
                                                                    <span class="text-[10px] uppercase font-bold">Size</span>
                                                                    <input type="range" id="size-${winId}" min="1" max="40" value="5" class="w-12 cursor-pointer">
                                                                    <div id="preview-${winId}" class="w-6 h-6 flex items-center justify-center border bg-white mt-1">
                                                                        <div id="dot-${winId}" class="bg-black rounded-full" style="width: 5px; height: 5px;"></div>
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            <!-- Área do Canvas -->
                                                            <div class="paint-canvas-frame flex-1 overflow-auto bg-[#808080] p-4 flex items-start justify-start">
                                                                <div class="paint-canvas-inner shadow-lg bg-white relative" style="cursor: crosshair;">
                                                                    <canvas id="cvs-${winId}" width="800" height="600" class="block"></canvas>
                                                                </div>
                                                            </div>
                                                        </div>

                                                        <!-- Rodapé / Paleta -->
                                                        <div class="paint-palette p-2 bg-[#c0c0c0] border-t border-white flex gap-1 flex-wrap" id="palette-${winId}">
                                                            <div class="flex items-center mr-4 border-r pr-4 border-gray-500">
                                                                <div id="current-color-${winId}" class="w-8 h-8 border-2 border-inset shadow-md" style="background: #000000;"></div>
                                                            </div>
                                                            <div class="flex flex-wrap gap-1 max-w-[400px]">
                                                                ${colors.map(c => `<div class="paint-color w-4 h-4 border border-gray-600 cursor-pointer hover:scale-110 transition-transform" data-color="${c}" style="background:${c}"></div>`).join('')}
                                                            </div>
                                                        </div>
                                                    </div>`;

                case 'snake':
                    return `
                                                                            <div class="bg-gray-800 h-full flex flex-col items-center justify-center p-2">
                                                                                <canvas id="snake-${winId}" width="200" height="200" class="snake-canvas"></canvas>
                                                                                <p class="text-white text-xs mt-2">Setas movem, P pausa</p>
                                                                                <button onclick="initSnake('${winId}')" class="mt-1 text-xs bg-white px-2 rounded">Reset</button>
                                                                            </div>`;

                case 'ttt':
                    return `
                                                            <div class="h-full bg-gray-200 flex flex-col items-center justify-center">
                                                                <h3 class="font-bold text-gray-700 mb-2" id="ttt-msg-${winId}">
                                                                    Sua vez (X)
                                                                </h3>

                                                                <div class="ttt-grid" id="ttt-grid-${winId}">
                                                                    ${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i =>
                        `<div class="ttt-cell"
                                                                            onclick="tttPlay('${winId}', ${i}, this)">
                                                                        </div>`
                    ).join('')}
                                                                </div>

                                                                <button
                                                                    class="mt-3 text-xs bg-blue-600 text-white px-3 py-1 rounded shadow hover:bg-blue-500"
                                                                    onclick="tttReset('${winId}')">
                                                                    Reiniciar
                                                                </button>
                                                            </div>`;

                case 'tetris':
                    return `
<div id="container-${winId}" class="flex items-center justify-center h-full bg-[#333] p-2 transition-colors duration-500">
                                                    <div id="frame-${winId}" class="bg-[#8b956d] p-3 border-[6px] border-[#555] rounded-lg shadow-lg select-none relative">

                                                        <!-- Menu de Skins -->
                                                        <div class="absolute top-2 right-2 z-10">
                                                            <button id="skin-btn-${winId}" class="bg-black/20 hover:bg-black/40 text-white text-[10px] px-2 py-1 rounded border border-white/20">
                                                                SKINS ▾
                                                            </button>
                                                            <div id="skin-menu-${winId}" class="hidden absolute right-0 mt-1 bg-[#222] border border-gray-600 rounded shadow-xl flex flex-col min-w-[100px] overflow-hidden">
                                                                <button class="skin-opt p-2 text-[10px] text-left hover:bg-gray-700 text-white border-b border-gray-700" data-skin="gameboy">Gameboy</button>
                                                                <button class="skin-opt p-2 text-[10px] text-left hover:bg-gray-700 text-white border-b border-gray-700" data-skin="nes">NES Color</button>
                                                                <button class="skin-opt p-2 text-[10px] text-left hover:bg-gray-700 text-white" data-skin="gradient">Color 2.5D</button>
                                                                <button class="skin-opt p-2 text-[10px] text-left hover:bg-gray-700 text-white border-b border-gray-700" data-skin="arcade">Arcade Neon</button>
<button class="skin-opt p-2 text-[10px] text-left hover:bg-gray-700 text-white border-b border-gray-700" data-skin="ice">Ice Blue</button>
<button class="skin-opt p-2 text-[10px] text-left hover:bg-gray-700 text-white border-b border-gray-700" data-skin="sunset">Sunset Vapor</button>
<button class="skin-opt p-2 text-[10px] text-left hover:bg-gray-700 text-white border-b border-gray-700" data-skin="matrix">Matrix Green</button>
<button class="skin-opt p-2 text-[10px] text-left hover:bg-gray-700 text-white" data-skin="mono">Monochrome Dark</button>
                                                            </div>
                                                        </div>

                                                        <div id="title-${winId}" class="text-center mb-2 font-bold text-[#0f380f] border-b border-[#0f380f] uppercase tracking-widest text-xs">
                                                            TETRIS – DOT MATRIX
                                                        </div>

                                                        <div id="inner-bg-${winId}" class="flex gap-3 bg-[#9bac7b] p-2 border-2 inset border-[#8b956d]">
                                                            <canvas id="tetris-${winId}" width="200" height="400"
                                                                class="border-2 border-[#0f380f] bg-[#8b956d]"></canvas>

                                                            <div class="flex flex-col justify-between items-center text-[#0f380f] font-mono min-w-[90px]">
                                                                <div id="stats-text-${winId}">
                                                                    <div class="text-[10px]">PONTOS</div>
                                                                    <div id="score-${winId}" class="text-lg font-bold mb-2">0</div>

                                                                    <div class="text-[10px]">LINHAS</div>
                                                                    <div id="lines-${winId}" class="text-lg font-bold">0</div>
                                                                </div>

                                                                <div class="mb-2 text-center">
                                                    <div class="text-[10px] mb-1">PRÓXIMA</div>
                                                    <canvas id="next-${winId}" width="80" height="80"
                                                        class="border border-current bg-black/10"></canvas>
</div>

                                                                <div class="text-[9px] text-center opacity-70 leading-tight">
                                                                    ← → mover<br>
                                                                    ↑ girar<br>
                                                                    ↓ rápido
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
</div>`;


                case 'glossybird':
                    return `
                                                    <div class="glossy-bird-container">
                                                        <div class="glossy-bird-frame">
                                                            <canvas
                                                                id="glossyBird-${winId}"
                                                                class="glossy-bird-canvas"
                                                                width="280"
                                                                height="380">
                                                            </canvas>
                                                        </div>
                                                    </div>
                                                    `;

                case 'lou':
                    return `
                        <div class="lou-room" id="lou-room-${winId}">
                            <div class="lou-rug"></div>
                            <div class="lou-actor">
                                <div class="lou-pet" id="lou-${winId}" onpointerdown="animateLou('${winId}', 'pet')">
                                    <div class="lou-eyes">
                                        <div class="lou-eye"><div class="lou-pupil"></div></div>
                                        <div class="lou-eye"><div class="lou-pupil"></div></div>
                                    </div>
                                    <div class="lou-mouth"></div>
                                </div>
                            </div>
                            <div class="lou-night"></div>
                            <span class="lou-zzz">z z Z</span>
                            <button class="lou-switch" title="Apagar ou acender a luz" aria-label="Luz" onclick="toggleSleep('${winId}')"><i></i></button>
                            <button class="lou-bowl" title="Dar comida" aria-label="Comida" onclick="animateLou('${winId}', 'feed')"></button>
                            <button class="lou-ball" title="Brincar de pular" aria-label="Bola" onclick="animateLou('${winId}', 'jump')"></button>
                        </div>`;

                case 'cmd':
                    return `
                                                                            <div class="cmd-body" onclick="document.getElementById('cmd-in-${winId}').focus()">
                                                                                <div id="cmd-out-${winId}">Glossows XP [Versão 10.0.00]<br>(c) Renan Studios. Todos os direitos reservados.<br><br>C:\\Users\\Admin></div>
                                                                                <span>C:\\Users\\Admin></span>
                                                                                <input type="text" id="cmd-in-${winId}" class="cmd-input" autocomplete="off">
                                                                            </div>`;

                case 'hub':
                    return `
<div class="hub-root h-full flex flex-col" style="
                                                    font-family: Tahoma, sans-serif;
                                                    background: linear-gradient(#eaf3ff, #d6e8ff);
">

                                                    <!-- Header -->
                                                    <div style="
                                                        background: linear-gradient(#3a6ea5,#2b5797);
                                                        color:white;
                                                        padding:10px;
                                                        font-weight:bold;
                                                        font-size:14px;
                                                        border-bottom:2px solid #1f3f73;
                                                    ">
                                                        Glossows Hub
                                                    </div>

                                                    <div class="flex flex-1">

                                                        <!-- Sidebar -->
                                                        <div style="
                                                            width:180px;
                                                            background:#f1f6ff;
                                                            border-right:1px solid #7f9db9;
                                                            padding:10px;
                                                        ">

                                                            <div class="hub-btn" onclick="hubSelect('${winId}','stats')"><i class="fas fa-chart-column"></i> Estatísticas</div>
                                                            <div class="hub-btn" onclick="hubSelect('${winId}','version')"><i class="fas fa-compact-disc"></i> Versão</div>
                                                            <div class="hub-btn" onclick="hubSelect('${winId}','uptime')"><i class="fas fa-stopwatch"></i> Tempo ligado</div>
                                                            <div class="hub-btn" onclick="hubSelect('${winId}','xp')"><i class="fas fa-star"></i> XP do Usuário</div>
                                                            <div class="hub-btn" onclick="hubSelect('${winId}','achievements')"><i class="fas fa-trophy"></i> Conquistas</div>
                                                            <div class="hub-btn" onclick="hubSelect('${winId}','credits')"><i class="fas fa-medal"></i> Créditos</div>
                                                            <button onclick="resetAchievements()" class="hub-reset-btn">
                                                Resetar Conquistas
</button>

                                                        </div>

                                                        <!-- Content -->
                                                        <div id="hub-content-${winId}" style="
                                                            flex:1;
                                                            padding:15px;
                                                            background:white;
                                                        ">
                                                            <h2 style="font-size:16px; color:#2b5797;">Bem-vindo ao Glossows Hub</h2>
                                                            <p>Selecione uma categoria ao lado.</p>
                                                        </div>
                                                    </div>

                                                    <!-- Footer -->
                                                    <div style="
                                                        background:#dbe7f9;
                                                        border-top:1px solid #7f9db9;
                                                        padding:5px 10px;
                                                        font-size:11px;
                                                        text-align:right;
                                                    ">
                                                        Glossows XP • Service Pack 3
                                                    </div>

</div>
`;

                case 'mines':
                    return `
<div class="p-3 flex flex-col items-center h-full select-none"
style="background:linear-gradient(#e9f0fb,#cddbf2);">

<!-- HUD -->
<div class="flex items-center justify-between w-[260px] px-2 py-1 mb-2"
style="
background:linear-gradient(#bfc9d9,#9aa7bd);
border:1px solid #6b7a94;
box-shadow:inset 0 1px #fff,inset 0 -2px 4px rgba(0,0,0,.35);
">

<div id="mines-count-${winId}" class="hud-box">010</div>

<button onclick="initMines('${winId}')"
class="reset-btn">
                            <i class="far fa-smile"></i>
</button>

<div id="time-${winId}" class="hud-box">000</div>
</div>

<!-- GRID -->
<div id="mines-${winId}"
class="grid grid-cols-8 gap-[2px] p-2 rounded"
style="
background:#7a8aa6;
border:2px solid #6b7a94;
box-shadow:inset 0 2px 4px rgba(0,0,0,.4);
">
${Array(64).fill(0).map((_, i) => `
<button
class="mine-btn"
data-index="${i}"
oncontextmenu="toggleFlag(event,'${winId}',${i},this)"
onclick="revealMine('${winId}',${i},this)">
</button>`).join("")}
</div>
</div>`;

                case 'music':
                    return `
<div class="music-player skin-default" id="musicPlayer">

                                                    <!-- Botão Skins -->
                                                    <div class="skins-btn" onclick="toggleSkinsMenu()">
                                                        Skins ▾
                                                    </div>

                                                    <!-- Menu Skins -->
                                                    <div class="skins-menu" id="skinsMenu">
                                                        <button onclick="setSkin('skin-default')">
                                                            <span class="skin-thumb thumb-default"></span>
                                                            Padrão
                                                        </button>
                                                        <button onclick="setSkin('skin-dark')">
                                                            <span class="skin-thumb thumb-dark"></span>
                                                            Dark
                                                        </button>
                                                        <button onclick="setSkin('skin-98')">
                                                            <span class="skin-thumb thumb-98"></span>
                                                            98
                                                        </button>
                                                        <button onclick="setSkin('skin-aero')">
                                                            <span class="skin-thumb thumb-aero"></span>
                                                            Frutiger Aero
                                                        </button>
                                                        <button onclick="setSkin('skin-metro')">
                                                    <span class="skin-thumb thumb-metro"></span>
                                                    Frutiger Metro
</button>

<button onclick="setSkin('skin-y2k')">
                                                    <span class="skin-thumb thumb-y2k"></span>
                                                    Y2K Chrome
</button>

<button onclick="setSkin('skin-discovery')">
                                                    <span class="skin-thumb thumb-discovery"></span>
                                                    Discovery
</button>

<button onclick="setSkin('skin-ipod')">
    <span class="skin-thumb thumb-ipod"></span>
    iPod
</button>
<button onclick="setSkin('skin-oldwinamp')">
                                                    <span class="skin-thumb thumb-oldwinamp"></span>
                                                    Old Winamp
</button>

<button onclick="setSkin('skin-itunes')">
                                                    <span class="skin-thumb thumb-itunes"></span>
                                                    iTunes 2003
</button>
                                                    </div>

                                                    <!-- Setas de seleção de música -->
                                                    <button class="music-select left" onclick="prevTrack('${winId}')">
                            <i class="fas fa-chevron-left"></i>
</button>

<button class="music-select right" onclick="nextTrack('${winId}')">
                            <i class="fas fa-chevron-right"></i>
</button>

                                                    <img id="cover-${winId}"
                                             src="img/aero.jpg"
                                             class="w-40 h-40 rounded-xl shadow-lg mx-auto"
                                             alt="Capa da música">

<div id="title-${winId}" class="title">
                                            Frutiger Aero Playlist
</div>

<audio id="audio-${winId}"
                                               src="audio/aquatic.mp3">
</audio>

                                                    <div class="progress-container">
                                                        <div class="progress-bar" onclick="seekMusic(event, '${winId}')">
                                                            <div class="progress-fill" id="progress-${winId}"></div>
                                                            <div class="progress-thumb" id="thumb-${winId}"></div>
                                                        </div>
                                                    </div>
                                                    <div class="time-hud">
                                                        <span id="current-${winId}">0:00</span>
                                                        <span id="duration-${winId}">19:09</span>
                                                    </div>

                                                    <!-- Visualizador fake – Old Winamp -->
<div class="fake-spectrum">
                                                    <span></span><span></span><span></span><span></span>
                                                    <span></span><span></span><span></span><span></span>
                                                    <span></span><span></span>
</div>

                                                    <div class="controls">
                            <button onclick="musicBack('${winId}')">
                                <i class="fas fa-backward"></i>
                            </button>

                            <button id="play-${winId}" class="play-btn" onclick="musicPlay('${winId}')">
                                <i class="fas fa-play"></i>
                            </button>

                            <button onclick="musicNext('${winId}')">
                                <i class="fas fa-forward"></i>
                            </button>
</div>
</div>`;

                case 'glosspong':
                    return `<div id="glosspong-root-${winId}" class="gp-root"></div>`;

                default: return 'App em construção.';
            }
        }

        // --- APP LOGIC ---

        // System
        function toggleStartMenu() {
            const menu = document.getElementById('start-menu');
            menu.classList.toggle('open');
        }

        function setWallpaper(index) {
            const body = document.getElementById('main-body');

            wallpapers.forEach(wp => body.classList.remove(wp));

            wallpaperIndex = index;
            body.classList.add(wallpapers[index]);

            unlockAchievement("wallpaper");
            saveProgress(); // ← LINHA ADICIONADA
        }

        function shutdown() {
            const shutdownScreen = document.getElementById('shutdown-screen');
            const blackScreen = document.getElementById('black-screen');
            const progressBar = document.getElementById('shutdown-progress');
            const statusText = document.getElementById('shutdown-status');

            const shutdownMessages = [
                'Salvando configurações...',
                'Fechando programas...',
                'Desligando drivers...',
                'Finalizando...'
            ];

            toggleStartMenu();

            shutdownScreen.style.display = 'flex';
            shutdownScreen.style.opacity = '0';
            shutdownScreen.style.transition = 'opacity 0.5s ease-in';

            setTimeout(() => {
                shutdownScreen.style.opacity = '1';
            }, 10);

            let progress = 0;
            let messageIndex = 0;

            const progressInterval = setInterval(() => {
                progress += Math.random() * 25;

                if (progress >= 100) {
                    progress = 100;
                    clearInterval(progressInterval);
                }

                progressBar.style.width = progress + '%';

                if (Math.floor(progress / 25) > messageIndex && messageIndex < shutdownMessages.length - 1) {
                    messageIndex++;
                    statusText.style.opacity = '0';

                    setTimeout(() => {
                        statusText.textContent = shutdownMessages[messageIndex];
                        statusText.style.opacity = '1';
                    }, 150);
                }
            }, 200);

            setTimeout(() => {
                statusText.textContent = 'É seguro desligar o computador.';
                progressBar.style.width = '100%';
            }, 3000);

            // 🔥 Novo comportamento final
            setTimeout(() => {

                // Mostrar tela preta
                blackScreen.style.display = 'block';
                blackScreen.style.transition = 'opacity 2s ease';
                blackScreen.style.opacity = '0';

                setTimeout(() => {
                    blackScreen.style.opacity = '1';
                }, 20);

                // Após fade total → tentar fechar
                setTimeout(() => {

                    // Tenta fechar a aba (funciona se foi aberta por script)
                    window.close();

                    // Fallback se o navegador bloquear
                    setTimeout(() => {
                        window.location.href = "about:blank";
                    }, 500);

                }, 2000);

            }, 4500);
        }

        function toggleSkinsMenu() {
            const menu = document.getElementById('skinsMenu');
            menu.style.display = menu.style.display === 'flex' ? 'none' : 'flex';
        }

        function setSkin(skin) {
            unlockAchievement("skins");
            const player = document.getElementById('musicPlayer');

            player.classList.remove('skin-default', 'skin-dark', 'skin-98', 'skin-aero', 'skin-metro', 'skin-y2k', 'skin-discovery', 'skin-oldwinamp', 'skin-itunes', 'skin-ipod');
            player.classList.add(skin);

            document.getElementById('skinsMenu').style.display = 'none';

            // ativa/desativa bokeh
            if (skin === "skin-metro") {
                startMetroBokeh();
            } else {
                stopMetroBokeh();
            }
}

// --- Arquivos salvos dentro do sistema ---
function fsRead() {
    try { return JSON.parse(localStorage.getItem('glossows_files')) || {}; } catch { return {}; }
}
function fsWrite(files) {
    try { localStorage.setItem('glossows_files', JSON.stringify(files)); return true; } catch { return false; }
}
function fsEsc(t) {
    return t.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
}
function fsRows() {
    return Object.entries(fsRead()).map(([name, f]) => ({
        name: fsEsc(name), note: true, date: f.date, type: 'Documento de Texto',
        size: Math.max(1, Math.ceil(f.text.length / 1024)) + ' KB',
        icon: 'txt', color: '#FEF9C3', stroke: '#CA8A04', selected: false
    }));
}
function npSetFile(ta, name) {
    ta.dataset.file = name;
    const title = ta.closest('.window')?.querySelector('.window-title');
    if (title) title.textContent = (name || 'Sem título') + ' - Bloco de Notas';
}
function npSave(ta, saveAs) {
    let name = ta.dataset.file;
    const files = fsRead();
    if (!name || saveAs) {
        name = (prompt('Nome do arquivo:', name || 'nota.txt') || '').trim();
        if (!name) return;
        if (!name.includes('.')) name += '.txt';
        if (Object.hasOwn(files, name) && name !== ta.dataset.file && !confirm('Substituir "' + name + '"?')) return;
    }
    files[name] = { ...files[name], trash: false, text: ta.value, date: new Date().toLocaleString('pt-BR').slice(0, 17).replace(',', '') };
    if (!fsWrite(files)) return _showToast('Não foi possível salvar.', 'error');
    npSetFile(ta, name);
    _showToast('Arquivo salvo!', 'success');
}
function npOpenList(winId, ta) {
    const wrap = document.getElementById(`np-${winId}`);
    wrap.querySelector('.np-open')?.remove();
    wrap.style.position = 'relative';
    const box = document.createElement('div');
    box.className = 'game-overlay np-open';
    box.style.inset = '0';
    const button = (label, onClick) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = label;
        b.onclick = () => { box.remove(); onClick?.(); };
        box.appendChild(b);
    };
    const files = fsRead();
    Object.keys(files).filter(name => !files[name].trash).forEach(name => button(name, () => {
        ta.value = files[name].text;
        npSetFile(ta, name);
        npUpdateStatus(winId);
    }));
    button('Abrir do computador...', () => npAction(winId, 'import'));
    button('Cancelar');
    box.style.overflow = 'auto';
    wrap.appendChild(box);
}
// duplo clique abre a nota; botão direito exclui
document.addEventListener('dblclick', e => {
    const row = e.target.closest('[data-note]');
    const note = row && fsRead()[row.dataset.note];
    if (!note) return;
    openApp('notepad');
    const all = document.querySelectorAll('.np-textarea');
    const ta = all[all.length - 1];
    ta.value = note.text;
    npSetFile(ta, row.dataset.note);
    npUpdateStatus(ta.id.replace('np-ta-', ''));
});
document.addEventListener('contextmenu', e => {
    const row = e.target.closest('[data-note]');
    if (!row) return;
    e.preventDefault();
    if (!confirm('Excluir "' + row.dataset.note + '"?')) return;
    const files = fsRead();
    delete files[row.dataset.note];
    if (fsWrite(files)) row.remove();
});

// --- NOTEPAD LOGIC ---
function npInit(winId) {
    const wrap = document.getElementById(`np-${winId}`);
    if (!wrap) return;
    const ta = document.getElementById(`np-ta-${winId}`);

    // Fechar dropdowns ao clicar fora
    document.addEventListener('click', function npOutside(e) {
        if (!wrap.contains(e.target)) {
            wrap.querySelectorAll('.np-menu-root.open').forEach(m => m.classList.remove('open'));
        }
        // limpa se janela sumiu
        if (!document.getElementById(`np-${winId}`)) {
            document.removeEventListener('click', npOutside);
        }
    });

    // Abrir/fechar dropdowns
    wrap.querySelectorAll('.np-menu-root').forEach(root => {
        root.querySelector('.np-menu-item').addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = root.classList.contains('open');
            wrap.querySelectorAll('.np-menu-root.open').forEach(m => m.classList.remove('open'));
            if (!isOpen) root.classList.add('open');
        });
    });

    // Hover entre menus enquanto algum está aberto
    wrap.querySelectorAll('.np-menu-root').forEach(root => {
        root.addEventListener('mouseenter', () => {
            if (wrap.querySelector('.np-menu-root.open')) {
                wrap.querySelectorAll('.np-menu-root.open').forEach(m => m.classList.remove('open'));
                root.classList.add('open');
            }
        });
    });

    // Status bar: posição do cursor e contagem
    ta.addEventListener('keyup', () => npUpdateStatus(winId));
    ta.addEventListener('click', () => npUpdateStatus(winId));
    ta.addEventListener('input', () => npUpdateStatus(winId));

    // Atalhos de teclado
    ta.addEventListener('keydown', (e) => {
        if (e.ctrlKey || e.metaKey) {
            if (e.key === 's') { e.preventDefault(); npAction(winId, 'save'); }
            if (e.key === 'n') { e.preventDefault(); npAction(winId, 'new'); }
            if (e.key === 'f') { e.preventDefault(); npAction(winId, 'find'); }
            if (e.key === 'h') { e.preventDefault(); npAction(winId, 'replace'); }
            if (e.key === 'a') { e.preventDefault(); ta.select(); }
        }
        if (e.key === 'F5') { e.preventDefault(); npAction(winId, 'time'); }
        if (e.key === 'Tab') {
            e.preventDefault();
            const s = ta.selectionStart, end = ta.selectionEnd;
            ta.value = ta.value.substring(0, s) + '    ' + ta.value.substring(end);
            ta.selectionStart = ta.selectionEnd = s + 4;
        }
    });

    npUpdateStatus(winId);
}

function npUpdateStatus(winId) {
    const ta = document.getElementById(`np-ta-${winId}`);
    const posEl = document.getElementById(`np-pos-${winId}`);
    const charEl = document.getElementById(`np-chars-${winId}`);
    const wordEl = document.getElementById(`np-words-${winId}`);
    if (!ta) return;

    const text = ta.value;
    const beforeCursor = text.substring(0, ta.selectionStart);
    const lines = beforeCursor.split('\n');
    const ln = lines.length;
    const col = lines[lines.length - 1].length + 1;

    if (posEl) posEl.textContent = `Ln ${ln}, Col ${col}`;
    if (charEl) charEl.textContent = `${text.length} caracteres`;
    if (wordEl) {
        const words = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
        wordEl.textContent = `${words} palavras`;
    }
}

function npAction(winId, action) {
    // fecha todos os dropdowns
    const wrap = document.getElementById(`np-${winId}`);
    if (wrap) wrap.querySelectorAll('.np-menu-root.open').forEach(m => m.classList.remove('open'));

    const ta = document.getElementById(`np-ta-${winId}`);
    if (!ta) return;

    switch (action) {
        case 'new':
            if (ta.value.trim() !== '') {
                if (!confirm('Deseja descartar as alterações e criar um novo documento?')) return;
            }
            ta.value = '';
            npSetFile(ta, '');
            npUpdateStatus(winId);
            break;

        case 'open':
            npOpenList(winId, ta);
            break;

        case 'import':
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = '.txt,.md,.log,.csv,.js,.html,.css,.json';
            input.onchange = (e) => {
                const file = e.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = (ev) => {
                    ta.value = ev.target.result;
                    ta.dataset.file = '';
                    npUpdateStatus(winId);
                    // atualiza título da janela
                    const titleEl = wrap?.closest('.window')?.querySelector('.window-title');
                    if (titleEl) titleEl.textContent = file.name + ' - Bloco de Notas';
                };
                reader.readAsText(file);
            };
            input.click();
            break;

        case 'save':
        case 'saveas':
            npSave(ta, action === 'saveas');
            break;

        case 'print':
            const w = window.open('', '_blank');
            w.document.write(`<pre style="font-family:monospace;white-space:pre-wrap">${ta.value.replace(/</g, '&lt;')}</pre>`);
            w.document.close();
            w.print();
            break;

        case 'undo':
            document.execCommand('undo');
            break;

        case 'cut':
            ta.focus();
            document.execCommand('cut');
            break;

        case 'copy':
            ta.focus();
            document.execCommand('copy');
            break;

        case 'paste':
            ta.focus();
            navigator.clipboard.readText().then(text => {
                const s = ta.selectionStart, e = ta.selectionEnd;
                ta.value = ta.value.substring(0, s) + text + ta.value.substring(e);
                ta.selectionStart = ta.selectionEnd = s + text.length;
                npUpdateStatus(winId);
            });
            break;

        case 'selectall':
            ta.select();
            break;

        case 'find':
            const fb = document.getElementById(`np-find-${winId}`);
            if (fb) {
                fb.style.display = fb.style.display === 'none' ? 'flex' : 'none';
                if (fb.style.display === 'flex') document.getElementById(`np-find-input-${winId}`)?.focus();
            }
            break;

        case 'replace':
            const term = prompt('Localizar:');
            if (!term) break;
            const repl = prompt('Substituir por:');
            if (repl === null) break;
            ta.value = ta.value.split(term).join(repl);
            npUpdateStatus(winId);
            _showToast(`Substituição concluída.`, 'info');
            break;

        case 'time':
            const now = new Date();
            const timeStr = now.toLocaleTimeString('pt-BR') + ' ' + now.toLocaleDateString('pt-BR');
            const s = ta.selectionStart;
            ta.value = ta.value.substring(0, s) + timeStr + ta.value.substring(ta.selectionEnd);
            ta.selectionStart = ta.selectionEnd = s + timeStr.length;
            npUpdateStatus(winId);
            break;

        case 'wordwrap':
            ta.style.whiteSpace = ta.style.whiteSpace === 'nowrap' ? '' : 'nowrap';
            const toggle = document.getElementById(`np-wrap-toggle-${winId}`);
            if (toggle) toggle.querySelector('span').textContent =
                ta.style.whiteSpace === 'nowrap' ? '   Quebra de Linha' : '✓ Quebra de Linha';
            break;

        case 'font-sm': ta.style.fontSize = '11px'; break;
        case 'font-md': ta.style.fontSize = '13px'; break;
        case 'font-lg': ta.style.fontSize = '16px'; break;

        case 'about':
            _showToast('Bloco de Notas — Glossows XP · Estilo Windows 7', 'info');
            break;
    }
}

function npFindNext(winId) {
    const ta = document.getElementById(`np-ta-${winId}`);
    const input = document.getElementById(`np-find-input-${winId}`);
    if (!ta || !input || !input.value) return;
    const term = input.value;
    const start = ta.value.indexOf(term, ta.selectionEnd);
    if (start !== -1) {
        ta.focus();
        ta.setSelectionRange(start, start + term.length);
    } else {
        // volta ao início
        const fromStart = ta.value.indexOf(term);
        if (fromStart !== -1) {
            ta.focus();
            ta.setSelectionRange(fromStart, fromStart + term.length);
        } else {
            _showToast(`"${term}" não encontrado.`, 'error');
        }
    }
}

function npFindClose(winId) {
    const fb = document.getElementById(`np-find-${winId}`);
    if (fb) fb.style.display = 'none';
}

// ═══════════════════════════════════════════════
//  GLOSSY PONG
// ═══════════════════════════════════════════════
function initGlossyPong(winId) {
    const root = document.getElementById(`glosspong-root-${winId}`);
    if (!root) return;
    const win = document.getElementById(winId);

    // ── Inject styles (once) ────────────────────
    if (!document.getElementById('gp-style')) {
        const s = document.createElement('style');
        s.id = 'gp-style';
        s.textContent = `
                    @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@700;900&display=swap');

                    .gp-root {
                        width:100%; height:100%;
                        background: radial-gradient(ellipse at 50% 0%,   #00e5ff22 0%, transparent 60%),
                                    radial-gradient(ellipse at 20% 100%,  #00ff9033 0%, transparent 55%),
                                    radial-gradient(ellipse at 80% 100%,  #00bfff22 0%, transparent 55%),
                                    linear-gradient(160deg, #0a1628 0%, #061220 50%, #030d18 100%);
                        display:flex; flex-direction:column; align-items:center; justify-content:center;
                        font-family:'Orbitron', sans-serif;
                        overflow:hidden; position:relative;
                        color:#e0f8ff;
                        user-select:none;
                    }

                    /* Frutiger Metro bokeh orbs */
                    .gp-orb {
                        position:absolute; border-radius:50%; pointer-events:none;
                        filter:blur(28px); opacity:.18;
                        animation: gpOrb linear infinite;
                    }
                    @keyframes gpOrb {
                        0%   { transform: translate(0,0) scale(1); }
                        50%  { transform: translate(var(--tx), var(--ty)) scale(1.3); }
                        100% { transform: translate(0,0) scale(1); }
                    }

                    /* ── Title screen ── */
                    .gp-title-screen {
                        display:flex; flex-direction:column;
                        align-items:center; justify-content:center;
                        gap:20px; animation: gpFadeIn .6s ease;
                        position:relative; z-index:2;
                    }
                    @keyframes gpFadeIn { from{opacity:0;transform:scale(.94)} to{opacity:1;transform:scale(1)} }

                    .gp-logo {
                        font-size:42px; font-weight:900; letter-spacing:.1em;
                        background: linear-gradient(180deg, #ffffff 0%, #a0f0ff 40%, #00c8ff 70%, #0080ff 100%);
                        -webkit-background-clip:text; -webkit-text-fill-color:transparent;
                        filter: drop-shadow(0 0 18px rgba(0,200,255,.7));
                        text-transform:uppercase;
                        animation: gpLogoShimmer 3s ease-in-out infinite;
                    }
                    @keyframes gpLogoShimmer {
                        0%,100% { filter: drop-shadow(0 0 18px rgba(0,200,255,.7)); }
                        50%     { filter: drop-shadow(0 0 32px rgba(0,240,255,1)); }
                    }
                    .gp-logo-sub {
                        font-size:10px; letter-spacing:.5em; color:#4de0ff99;
                        margin-top:-16px; text-transform:uppercase;
                    }

                    .gp-mode-row { display:flex; gap:14px; }

                    .gp-mode-btn {
                        position:relative; overflow:hidden;
                        padding:13px 32px; border-radius:40px; cursor:pointer;
                        font-family:'Orbitron',sans-serif; font-size:12px; font-weight:700;
                        letter-spacing:.12em; text-transform:uppercase; border:none; outline:none;
                        color:#fff;
                        background: linear-gradient(160deg, rgba(255,255,255,.22) 0%,
                                                             rgba(0,200,255,.15) 50%,
                                                             rgba(0,100,180,.25) 100%);
                        backdrop-filter: blur(12px);
                        border:1px solid rgba(255,255,255,.35);
                        box-shadow: 0 6px 24px rgba(0,180,255,.3),
                                    inset 0 1px 0 rgba(255,255,255,.6),
                                    inset 0 -1px 0 rgba(0,0,0,.2);
                        transition: transform .15s, box-shadow .15s;
                    }
                    .gp-mode-btn::after {
                        content:''; position:absolute;
                        inset:0 0 55% 0; border-radius:40px 40px 0 0;
                        background:rgba(255,255,255,.18); pointer-events:none;
                    }
                    .gp-mode-btn:hover {
                        transform:translateY(-3px) scale(1.04);
                        box-shadow: 0 12px 36px rgba(0,220,255,.5),
                                    inset 0 1px 0 rgba(255,255,255,.7),
                                    inset 0 -1px 0 rgba(0,0,0,.2);
                    }
                    .gp-mode-btn:active { transform:scale(.97); }

                    .gp-hint { font-size:9px; color:#4de0ff66; letter-spacing:.2em; text-transform:uppercase; }

                    /* ── Arena ── */
                    .gp-arena-wrap {
                        position:relative; z-index:2;
                        display:flex; flex-direction:column; align-items:center; gap:8px;
                        animation: gpFadeIn .4s ease;
                    }

                    .gp-scoreboard {
                        display:flex; align-items:center; gap:32px;
                        font-size:36px; font-weight:900; letter-spacing:.08em;
                        color:#cff5ff;
                        text-shadow: 0 0 16px rgba(0,220,255,.8);
                    }
                    .gp-score-sep { font-size:20px; color:#0af3; }

                    .gp-canvas-wrap {
                        position:relative; border-radius:16px; overflow:hidden;
                        border:1px solid rgba(0,200,255,.3);
                        box-shadow: 0 0 40px rgba(0,180,255,.15),
                                    inset 0 0 20px rgba(0,0,0,.5);
                    }
                    #gp-canvas-${winId} { display:block; }

                    /* Countdown overlay */
                    .gp-countdown {
                        position:absolute; inset:0;
                        display:flex; align-items:center; justify-content:center;
                        background:rgba(3,12,24,.55); backdrop-filter:blur(4px);
                        font-size:80px; font-weight:900; color:#fff;
                        text-shadow: 0 0 30px rgba(0,220,255,1);
                        animation: gpFadeIn .2s ease;
                        border-radius:16px;
                        z-index:5;
                    }

                    /* Win screen */
                    .gp-win-screen {
                        position:absolute; inset:0;
                        display:flex; flex-direction:column;
                        align-items:center; justify-content:center; gap:16px;
                        background:rgba(3,12,24,.75); backdrop-filter:blur(8px);
                        border-radius:16px; z-index:6;
                        animation: gpFadeIn .4s ease;
                    }
                    .gp-win-title {
                        font-size:26px; font-weight:900; letter-spacing:.12em;
                        background: linear-gradient(180deg,#fff 0%,#7ff 50%,#0af 100%);
                        -webkit-background-clip:text; -webkit-text-fill-color:transparent;
                        filter:drop-shadow(0 0 16px rgba(0,230,255,.9));
                    }
                    .gp-win-sub { font-size:11px; color:#4de0ff99; letter-spacing:.3em; }
                    .gp-win-btn {
                        margin-top:8px; padding:11px 28px; border-radius:30px;
                        font-family:'Orbitron',sans-serif; font-size:11px; font-weight:700;
                        letter-spacing:.14em; text-transform:uppercase; cursor:pointer; border:none;
                        color:#fff;
                        background: linear-gradient(160deg, rgba(255,255,255,.2),rgba(0,180,255,.25));
                        backdrop-filter:blur(8px);
                        border:1px solid rgba(255,255,255,.3);
                        box-shadow:0 4px 18px rgba(0,180,255,.3), inset 0 1px 0 rgba(255,255,255,.5);
                        position:relative; overflow:hidden;
                        transition:transform .15s, box-shadow .15s;
                    }
                    .gp-win-btn::after {
                        content:''; position:absolute; inset:0 0 55% 0;
                        border-radius:30px 30px 0 0;
                        background:rgba(255,255,255,.15); pointer-events:none;
                    }
                    .gp-win-btn:hover {
                        transform:translateY(-2px);
                        box-shadow:0 8px 28px rgba(0,220,255,.5), inset 0 1px 0 rgba(255,255,255,.6);
                    }

                    .gp-back-btn {
                        font-family:'Orbitron',sans-serif; font-size:9px;
                        letter-spacing:.2em; text-transform:uppercase;
                        color:#4de0ff88; background:none; border:none; cursor:pointer;
                        padding:4px 12px; transition:color .15s;
                    }
                    .gp-back-btn:hover { color:#4de0ffcc; }
                `;
        document.head.appendChild(s);
    }

    // ── Metro bokeh orbs ─────────────────────────
    const orbColors = ['#00e5ff', '#00ff99', '#a0f', '#ff0090', '#0af'];
    for (let i = 0; i < 7; i++) {
        const orb = document.createElement('div');
        orb.className = 'gp-orb';
        const sz = 80 + Math.random() * 140;
        orb.style.cssText = `
                    width:${sz}px; height:${sz}px;
                    left:${Math.random() * 90}%; top:${Math.random() * 90}%;
                    background:${orbColors[i % orbColors.length]};
                    --tx:${(Math.random() - .5) * 80}px;
                    --ty:${(Math.random() - .5) * 80}px;
                    animation-duration:${7 + Math.random() * 8}s;
                    animation-delay:${-Math.random() * 10}s;
                `;
        root.appendChild(orb);
    }

    // ── State ────────────────────────────────────
    let mode = null;   // 'pvc' | 'pvp'
    let phase = 'title'; // 'title'|'countdown'|'playing'|'win'

    const W = 560, H = 340;
    const PAD_W = 10, PAD_H = 68;
    const BALL_R = 7;
    const WIN_SCORE = 10;

    let p1 = { y: H / 2 - PAD_H / 2, vy: 0, score: 0 };
    let p2 = { y: H / 2 - PAD_H / 2, vy: 0, score: 0 };
    let ball = { x: W / 2, y: H / 2, vx: 0, vy: 0 };
    let keys = {};
    let cpuSmoothY = H / 2;

    // ── Render helpers ───────────────────────────
    function showTitle() {
        phase = 'title';
        if (win?._gpAnimId) { cancelAnimationFrame(win._gpAnimId); win._gpAnimId = null; }

        root.querySelectorAll('.gp-arena-wrap,.gp-title-screen').forEach(e => e.remove());

        const el = document.createElement('div');
        el.className = 'gp-title-screen';
        el.innerHTML = `
                    <div class="gp-logo">Glossy Pong</div>
                    <div class="gp-logo-sub">Classic Reborn • Glossows XP</div>
                    <div class="gp-mode-row">
                        <button class="gp-mode-btn" id="gp-pvc-${winId}">
                            <i class="fas fa-user" style="margin-right:8px;font-size:10px"></i>vs CPU
                        </button>
                        <button class="gp-mode-btn" id="gp-pvp-${winId}">
                            <i class="fas fa-users" style="margin-right:8px;font-size:10px"></i>vs Player
                        </button>
                    </div>
                    <div class="gp-hint">PvP: W/S vs ↑/↓ &nbsp;|&nbsp; Primeiro a ${WIN_SCORE} pontos vence</div>
                `;
        root.appendChild(el);

        document.getElementById(`gp-pvc-${winId}`).onclick = () => startGame('pvc');
        document.getElementById(`gp-pvp-${winId}`).onclick = () => startGame('pvp');

        // Animate orbs on title with a simple canvas preview
        animateTitle();
    }

    // Animated background-only title loop
    let titleAnimId = null;
    function animateTitle() {
        if (titleAnimId) cancelAnimationFrame(titleAnimId);
        // just keep orbs alive (CSS animations handle it)
        // nothing extra needed
    }

    function startGame(m) {
        mode = m;
        root.querySelectorAll('.gp-title-screen').forEach(e => e.remove());
        buildArena();
        startRound();
    }

    // ── Arena DOM ────────────────────────────────
    let canvas, ctx, arenaWrap;
    function buildArena() {
        arenaWrap = document.createElement('div');
        arenaWrap.className = 'gp-arena-wrap';
        arenaWrap.innerHTML = `
                    <div class="gp-scoreboard">
                        <span id="gp-s1-${winId}">0</span>
                        <span class="gp-score-sep">:</span>
                        <span id="gp-s2-${winId}">0</span>
                    </div>
                    <div class="gp-canvas-wrap" id="gp-cw-${winId}">
                        <canvas id="gp-canvas-${winId}" width="${W}" height="${H}"></canvas>
                    </div>
                    <button class="gp-back-btn" id="gp-back-${winId}">← Menu</button>
                `;
        root.appendChild(arenaWrap);
        canvas = document.getElementById(`gp-canvas-${winId}`);
        ctx = canvas.getContext('2d');

        document.getElementById(`gp-back-${winId}`).onclick = () => {
            stopGame();
            root.querySelectorAll('.gp-arena-wrap').forEach(e => e.remove());
            showTitle();
        };
    }

    function updateScore() {
        const e1 = document.getElementById(`gp-s1-${winId}`);
        const e2 = document.getElementById(`gp-s2-${winId}`);
        if (e1) e1.textContent = p1.score;
        if (e2) e2.textContent = p2.score;
    }

    // ── Round & countdown ────────────────────────
    function startRound() {
        // Reset positions
        p1.y = H / 2 - PAD_H / 2;
        p2.y = H / 2 - PAD_H / 2;
        cpuSmoothY = H / 2;

        // Serve ball
        const ang = (Math.random() * 60 - 30) * Math.PI / 180;
        const spd = 4.2;
        const dir = Math.random() < .5 ? 1 : -1;
        ball.x = W / 2; ball.y = H / 2;
        ball.vx = Math.cos(ang) * spd * dir;
        ball.vy = Math.sin(ang) * spd;

        countdown(3);
    }

    function countdown(n) {
        phase = 'countdown';
        stopGame();

        // Remove any old overlay
        document.getElementById(`gp-cd-${winId}`)?.remove();
        document.getElementById(`gp-win-${winId}`)?.remove();

        const cw = document.getElementById(`gp-cw-${winId}`);
        if (!cw) return;

        renderFrame(); // draw static frame behind countdown

        if (n <= 0) {
            phase = 'playing';
            gameLoop();
            return;
        }

        const el = document.createElement('div');
        el.className = 'gp-countdown';
        el.id = `gp-cd-${winId}`;
        el.textContent = n;
        cw.appendChild(el);

        setTimeout(() => {
            el.remove();
            countdown(n - 1);
        }, 900);
    }

    function stopGame() {
        if (win?._gpAnimId) { cancelAnimationFrame(win._gpAnimId); win._gpAnimId = null; }
    }

    // ── Game loop ────────────────────────────────
    function gameLoop() {
        if (phase !== 'playing') return;
        update();
        renderFrame();
        win._gpAnimId = requestAnimationFrame(gameLoop);
    }

    const PAD_SPEED = 5.5;

    function update() {
        // P1 controls (W/S)
        if (keys['w'] || keys['W']) p1.y = Math.max(0, p1.y - PAD_SPEED);
        if (keys['s'] || keys['S']) p1.y = Math.min(H - PAD_H, p1.y + PAD_SPEED);

        // P2 controls (ArrowUp/Down) or CPU
        if (mode === 'pvp') {
            if (keys['ArrowUp']) p2.y = Math.max(0, p2.y - PAD_SPEED);
            if (keys['ArrowDown']) p2.y = Math.min(H - PAD_H, p2.y + PAD_SPEED);
        } else {
            // CPU: smooth tracking with slight delay
            const target = ball.y - PAD_H / 2;
            cpuSmoothY += (target - cpuSmoothY) * 0.065;
            p2.y = Math.max(0, Math.min(H - PAD_H, cpuSmoothY));
        }

        // Ball movement
        ball.x += ball.vx;
        ball.y += ball.vy;

        // Top/bottom bounce
        if (ball.y - BALL_R < 0) { ball.y = BALL_R; ball.vy *= -1; }
        if (ball.y + BALL_R > H) { ball.y = H - BALL_R; ball.vy *= -1; }

        // Paddle collisions
        const P1X = 18, P2X = W - 18 - PAD_W;

        // P1 paddle
        if (ball.vx < 0 &&
            ball.x - BALL_R < P1X + PAD_W &&
            ball.x + BALL_R > P1X &&
            ball.y > p1.y - 2 && ball.y < p1.y + PAD_H + 2) {
            ball.x = P1X + PAD_W + BALL_R;
            const rel = (ball.y - (p1.y + PAD_H / 2)) / (PAD_H / 2);
            const spd = Math.min(Math.hypot(ball.vx, ball.vy) * 1.04, 11);
            const ang = rel * 60 * Math.PI / 180;
            ball.vx = Math.cos(ang) * spd;
            ball.vy = Math.sin(ang) * spd;
        }

        // P2 paddle
        if (ball.vx > 0 &&
            ball.x + BALL_R > P2X &&
            ball.x - BALL_R < P2X + PAD_W &&
            ball.y > p2.y - 2 && ball.y < p2.y + PAD_H + 2) {
            ball.x = P2X - BALL_R;
            const rel = (ball.y - (p2.y + PAD_H / 2)) / (PAD_H / 2);
            const spd = Math.min(Math.hypot(ball.vx, ball.vy) * 1.04, 11);
            const ang = rel * 60 * Math.PI / 180;
            ball.vx = -Math.cos(ang) * spd;
            ball.vy = Math.sin(ang) * spd;
        }

        // Score
if (ball.x < 0) {
    p2.score++;
    updateScore();

    // trava a bola imediatamente
    ball.vx = 0;
    ball.vy = 0;

    if (!checkWin()) {
        phase = 'countdown';
        stopGame();
        setTimeout(() => startRound(), 200);
    }

    return;
}

if (ball.x > W) {
    p1.score++;
    updateScore();

    // trava a bola imediatamente
    ball.vx = 0;
    ball.vy = 0;

    if (!checkWin()) {
        phase = 'countdown';
        stopGame();
        setTimeout(() => startRound(), 200);
    }

    return;
}
    }

    function checkWin() {
        if (p1.score >= WIN_SCORE || p2.score >= WIN_SCORE) {
            phase = 'win';
            stopGame();
            const winner = p1.score >= WIN_SCORE
                ? (mode === 'pvc' ? 'Você' : 'Jogador 1')
                : (mode === 'pvc' ? 'CPU' : 'Jogador 2');
            showWin(winner);
            return true;
        }
        return false;
    }

    function showWin(winner) {
        const cw = document.getElementById(`gp-cw-${winId}`);
        if (!cw) return;

        const el = document.createElement('div');
        el.className = 'gp-win-screen';
        el.id = `gp-win-${winId}`;
        el.innerHTML = `
                    <div class="gp-win-title">${winner} venceu!</div>
                    <div class="gp-win-sub">${p1.score} — ${p2.score}</div>
                    <button class="gp-win-btn" id="gp-replay-${winId}">Jogar Novamente</button>
                    <button class="gp-win-btn" id="gp-menu2-${winId}" style="margin-top:-4px;font-size:9px;opacity:.75">Menu</button>
                `;
        cw.appendChild(el);

        document.getElementById(`gp-replay-${winId}`).onclick = () => {
            el.remove(); p1.score = 0; p2.score = 0; updateScore(); startRound();
        };
        document.getElementById(`gp-menu2-${winId}`).onclick = () => {
            stopGame();
            root.querySelectorAll('.gp-arena-wrap').forEach(e => e.remove());
            p1.score = 0; p2.score = 0;
            showTitle();
        };
    }

    // ── Render ───────────────────────────────────
    function renderFrame() {
        if (!ctx) return;

        // Background
        const bg = ctx.createLinearGradient(0, 0, W, H);
        bg.addColorStop(0, '#060f1e');
        bg.addColorStop(.5, '#04091a');
        bg.addColorStop(1, '#02060f');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, W, H);

        // Center line (dashed glow)
        ctx.save();
        ctx.setLineDash([12, 10]);
        ctx.strokeStyle = 'rgba(0,200,255,0.18)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(W / 2, 0); ctx.lineTo(W / 2, H);
        ctx.stroke();
        ctx.restore();

        // Court subtle glow
        ctx.save();
        const cx = W / 2, cy = H / 2;
        const grd = ctx.createRadialGradient(cx, cy, 10, cx, cy, Math.max(W, H) * .55);
        grd.addColorStop(0, 'rgba(0,180,255,0.04)');
        grd.addColorStop(1, 'transparent');
        ctx.fillStyle = grd;
        ctx.fillRect(0, 0, W, H);
        ctx.restore();

        // Paddles (glossy transparent)
        drawPaddle(ctx, 18, p1.y, '#00e5ff');
        drawPaddle(ctx, W - 18 - PAD_W, p2.y, '#00ff99');

        // Ball
        drawBall(ctx, ball.x, ball.y);
    }

    function drawPaddle(c, x, y, color) {
        const r = 6;
        // Body — semi-transparent glass
        c.save();
        c.beginPath();
        roundRect(c, x, y, PAD_W, PAD_H, r);
        const g = c.createLinearGradient(x, y, x + PAD_W, y + PAD_H);
        g.addColorStop(0, 'rgba(255,255,255,0.18)');
        g.addColorStop(.4, 'rgba(255,255,255,0.08)');
        g.addColorStop(1, 'rgba(0,0,0,0.15)');
        c.fillStyle = g;
        c.fill();

        // Glow border
        c.beginPath();
        roundRect(c, x, y, PAD_W, PAD_H, r);
        c.strokeStyle = color.replace(')', ',.7)').replace('rgb(', 'rgba(') || `rgba(0,230,255,.7)`;
        c.strokeStyle = color + 'bb';
        c.lineWidth = 1.5;
        c.stroke();

        // Top gloss highlight
        c.beginPath();
        roundRect(c, x + 1, y + 1, PAD_W - 2, PAD_H * .42, r - 1);
        const gh = c.createLinearGradient(0, y, 0, y + PAD_H * .42);
        gh.addColorStop(0, 'rgba(255,255,255,0.45)');
        gh.addColorStop(1, 'rgba(255,255,255,0.0)');
        c.fillStyle = gh;
        c.fill();

        // Glow shadow
        c.shadowColor = color;
        c.shadowBlur = 18;
        c.beginPath();
        roundRect(c, x, y, PAD_W, PAD_H, r);
        c.strokeStyle = color + '55';
        c.lineWidth = 6;
        c.stroke();
        c.restore();
    }

    function drawBall(c, x, y) {
        c.save();
        // Outer glow
        c.shadowColor = '#00e5ff';
        c.shadowBlur = 22;

        // Ball gradient
        const g = c.createRadialGradient(x - BALL_R * .35, y - BALL_R * .35, BALL_R * .1,
            x, y, BALL_R);
        g.addColorStop(0, 'rgba(255,255,255,0.95)');
        g.addColorStop(.35, 'rgba(180,240,255,0.85)');
        g.addColorStop(.7, 'rgba(0,200,255,0.7)');
        g.addColorStop(1, 'rgba(0,120,200,0.5)');

        c.beginPath();
        c.arc(x, y, BALL_R, 0, Math.PI * 2);
        c.fillStyle = g;
        c.fill();

        // Specular
        c.beginPath();
        c.arc(x - BALL_R * .3, y - BALL_R * .35, BALL_R * .3, 0, Math.PI * 2);
        c.fillStyle = 'rgba(255,255,255,0.7)';
        c.fill();
        c.restore();
    }

    function roundRect(c, x, y, w, h, r) {
        c.beginPath();
        c.moveTo(x + r, y);
        c.lineTo(x + w - r, y);
        c.quadraticCurveTo(x + w, y, x + w, y + r);
        c.lineTo(x + w, y + h - r);
        c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        c.lineTo(x + r, y + h);
        c.quadraticCurveTo(x, y + h, x, y + h - r);
        c.lineTo(x, y + r);
        c.quadraticCurveTo(x, y, x + r, y);
        c.closePath();
    }

    // ── Keyboard ─────────────────────────────────
    const onKeyDown = e => {
        keys[e.key] = true;
        // Prevent scrolling for arrow keys
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key) &&
            phase === 'playing') e.preventDefault();
    };
    const onKeyUp = e => { keys[e.key] = false; };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    // Store refs for cleanup
    if (win) {
        win._gpKeyDown = onKeyDown;
        win._gpKeyUp = onKeyUp;
    }

    // ── Boot ─────────────────────────────────────
    showTitle();
}

        // Calculator
function calcInput(winId, val) {
    const disp = document.getElementById(`calc-disp-${winId}`);
    const expr = document.getElementById(`calc-expr-${winId}`);
    let cur = disp.innerText;
    if (['Erro', 'Infinity', 'NaN'].includes(cur)) disp.innerText = cur = '0';

    if (val === 'C') {
        disp.innerText = '0';
        if (expr) expr.innerText = '';
        return;
    }
    if (val === '⌫') {
        disp.innerText = cur.length > 1 ? cur.slice(0, -1) : '0';
        return;
    }
    if (val === '=') {
        try {
            if (expr) expr.innerText = cur + ' =';
            let raw = cur
                // multiplicação implícita: 2π, 3(4), 2sqrt(9)
                .replace(/(\d|\)|π)(?=π|\(|[a-df-z]|e(?![+\-\d]))/g, '$1*')
                .replace(/(π|\))(?=\d)/g, '$1*')
                .replace(/×/g, '*').replace(/÷/g, '/')
                .replace(/π/g, Math.PI)
                .replace(/(?<!\d)e|e(?![+\-\d])/g, Math.E)
                .replace(/sin\(/g, 'Math.sin(')
                .replace(/cos\(/g, 'Math.cos(')
                .replace(/tan\(/g, 'Math.tan(')
                .replace(/log\(/g, 'Math.log10(')
                .replace(/ln\(/g, 'Math.log(')
                .replace(/sqrt\(/g, 'Math.sqrt(')
                .replace(/sq\(([^)]+)\)/g, '(($1)*($1))');
            let result = Function('"use strict"; return (' + raw + ')')();
            result = parseFloat(result.toPrecision(12));
            disp.innerText = String(result);
            calcCount++;
            if (calcCount >= 10) unlockAchievement("calc_master");
        } catch {
            disp.innerText = 'Erro';
        }
        return;
    }
    if (val === '±') {
        if (cur !== '0') disp.innerText = cur.startsWith('-') ? cur.slice(1) : '-' + cur;
        return;
    }
    if (val === '%') {
        try { disp.innerText = String(parseFloat(cur) / 100); } catch { disp.innerText = 'Erro'; }
        return;
    }

    // acrescentar ao display
    const operators = ['+', '-', '*', '/', '×', '÷'];
    const lastChar = cur.slice(-1);
    if (cur === '0' && !['.', '+', '-', '*', '/', '×', '÷', '(', ')'].includes(val) && !val.endsWith('(')) {
        disp.innerText = val;
    } else if (operators.includes(val) && operators.includes(lastChar)) {
        disp.innerText = cur.slice(0, -1) + val; // troca operador
    } else {
        disp.innerText += val;
    }
}

function calcSetMode(winId, mode) {
    const sciPanel = document.getElementById(`calc-sci-panel-${winId}`);
    const wrap = document.getElementById(`calc-wrap-${winId}`);
    const btnStd = document.getElementById(`calc-mode-std-${winId}`);
    const btnSci = document.getElementById(`calc-mode-sci-${winId}`);
    if (!sciPanel) return;
    if (mode === 'sci') {
        sciPanel.style.display = 'grid';
        wrap.style.width = '340px';
        btnSci.classList.add('active');
        btnStd.classList.remove('active');
    } else {
        sciPanel.style.display = 'none';
        wrap.style.width = '';
        btnStd.classList.add('active');
        btnSci.classList.remove('active');
    }
}

// ==============================
// GLOSSPLAY — VIDEO PLAYER
// ==============================

const gpVideos = [
    { title: 'Pool Day', src: 'videos/poolday.mp4' } // relativo ao index.html
];

const gpCurrentIndex = {};

function initGlossPlay(winId) {
    gpCurrentIndex[winId] = 0;
    const video = document.getElementById(`gp-video-${winId}`);
    if (!video || gpVideos.length === 0) return;

    gpLoadVideo(winId, 0);
    video.addEventListener('timeupdate', () => gpUpdateSeek(winId));
    video.addEventListener('loadedmetadata', () => gpUpdateDuration(winId));
    video.addEventListener('ended', () => gpNext(winId));
}

function gpLoadVideo(winId, index) {
    if (!gpVideos.length) return;
    const video = document.getElementById(`gp-video-${winId}`);
    const placeholder = document.getElementById(`gp-placeholder-${winId}`);
    const titleEl = document.getElementById(`gp-title-${winId}`);
    const playBtn = document.getElementById(`gp-play-${winId}`);
    const track = gpVideos[index];

    video.src = track.src;
    video.load();
    video.onerror = () => console.error('GlossPlay: erro ao carregar vídeo →', video.src, video.error);
    if (placeholder) placeholder.style.display = 'none';
    if (titleEl) titleEl.textContent = track.title;
    if (playBtn) playBtn.innerHTML = '<i class="fas fa-play"></i>';
    gpCurrentIndex[winId] = index;
}

function gpTogglePlay(winId) {
    if (!gpVideos.length) return;
    const video = document.getElementById(`gp-video-${winId}`);
    const playBtn = document.getElementById(`gp-play-${winId}`);
    if (!video || !playBtn) return;

    if (video.paused) {
        video.play()
            .then(() => {
                playBtn.innerHTML = '<i class="fas fa-pause"></i>';
            })
            .catch(err => {
                console.warn('GlossPlay: falha ao reproduzir:', err);
                playBtn.innerHTML = '<i class="fas fa-play"></i>';
            });
    } else {
        video.pause();
        playBtn.innerHTML = '<i class="fas fa-play"></i>';
    }
}

function gpNext(winId) {
    if (!gpVideos.length) return;
    gpLoadVideo(winId, (gpCurrentIndex[winId] + 1) % gpVideos.length);
}

function gpPrev(winId) {
    if (!gpVideos.length) return;
    const prev = (gpCurrentIndex[winId] - 1 + gpVideos.length) % gpVideos.length;
    gpLoadVideo(winId, prev);
}

function gpSeek(e, winId) {
    const video = document.getElementById(`gp-video-${winId}`);
    const bar = document.getElementById(`gp-seekbar-${winId}`);
    if (!video || !video.duration) return;
    const rect = bar.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    video.currentTime = pct * video.duration;
    gpUpdateSeek(winId);
}

function gpUpdateSeek(winId) {
    const video = document.getElementById(`gp-video-${winId}`);
    const fill = document.getElementById(`gp-seekfill-${winId}`);
    const thumb = document.getElementById(`gp-seekthumb-${winId}`);
    const current = document.getElementById(`gp-current-${winId}`);
    if (!video || !video.duration) return;
    const pct = (video.currentTime / video.duration) * 100;
    if (fill) fill.style.width = pct + '%';
    if (thumb) thumb.style.left = pct + '%';
    if (current) current.textContent = gpFormatTime(video.currentTime);
}

function gpUpdateDuration(winId) {
    const video = document.getElementById(`gp-video-${winId}`);
    const dur = document.getElementById(`gp-duration-${winId}`);
    if (!video || !dur) return;
    dur.textContent = gpFormatTime(video.duration);
}

function gpVol(input, winId) {
    const video = document.getElementById(`gp-video-${winId}`);
    if (video) video.volume = parseFloat(input.value);
}

function gpFullscreen(winId) {
    const video = document.getElementById(`gp-video-${winId}`);
    if (!video) return;
    if (video.requestFullscreen) video.requestFullscreen();
    else if (video.webkitRequestFullscreen) video.webkitRequestFullscreen();
}

function gpFormatTime(s) {
    if (!s || isNaN(s)) return '0:00';
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60).toString().padStart(2, '0');
    return `${m}:${sec}`;
}

function gpToggleSkins(winId) {
    const menu = document.getElementById(`gp-skins-${winId}`);
    if (!menu) return;
    menu.style.display = menu.style.display === 'flex' ? 'none' : 'flex';
}

/* ── Vaga-lumes bokeh — canvas animado ── */
function gpStartFireflies(winId) {
    const el = document.getElementById(`glossplay-${winId}`);
    if (!el) return;
    gpStopFireflies(winId);

    // ↓ canvas vai dentro da área de vídeo, não no glossplay raiz
    const videoArea = el.querySelector('.gp-video-area');
    if (!videoArea) return;

    const canvas = document.createElement('canvas');
    canvas.className = 'gp-firefly-canvas';
    canvas.id = `gp-fireflies-${winId}`;
    videoArea.insertBefore(canvas, videoArea.firstChild); // ← primeiro filho = atrás de tudo

    // … resto da função igual, só troca "el" por "videoArea" no ResizeObserver
    const ctx = canvas.getContext('2d');

    const flies = Array.from({ length: 22 }, () => ({
        x: Math.random(),
        y: Math.random(),
        coreR: 1.2 + Math.random() * 2.2,
        glowR: 10 + Math.random() * 22,
        alpha: 0.08 + Math.random() * 0.65,
        alphaDir: Math.random() > 0.5 ? 1 : -1,
        alphaSpeed: 0.004 + Math.random() * 0.012,
        vx: (Math.random() - 0.5) * 0.00025,
        vy: (Math.random() - 0.5) * 0.00018,
        hue: 105 + Math.random() * 50,
        sat: 80 + Math.random() * 20,
    }));

    function resize() {
        canvas.width = videoArea.offsetWidth;  // ← videoArea
        canvas.height = videoArea.offsetHeight;
    }
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(videoArea); // ← videoArea

    function draw() {
        const W = canvas.width, H = canvas.height;
        ctx.clearRect(0, 0, W, H);

        for (const f of flies) {
            f.alpha += f.alphaSpeed * f.alphaDir;
            if (f.alpha >= 0.88) { f.alpha = 0.88; f.alphaDir = -1; }
            if (f.alpha <= 0.04) { f.alpha = 0.04; f.alphaDir = 1; }

            f.x += f.vx;
            f.y += f.vy;
            if (f.x < -0.02) f.x = 1.02;
            if (f.x > 1.02) f.x = -0.02;
            if (f.y < -0.02) f.y = 1.02;
            if (f.y > 1.02) f.y = -0.02;

            const cx = f.x * W, cy = f.y * H;
            const { hue: h, sat: s, alpha: a } = f;

            const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, f.glowR);
            glow.addColorStop(0, `hsla(${h}, ${s}%, 68%, ${a * 0.75})`);
            glow.addColorStop(0.25, `hsla(${h}, ${s}%, 58%, ${a * 0.40})`);
            glow.addColorStop(0.6, `hsla(${h}, ${s}%, 48%, ${a * 0.12})`);
            glow.addColorStop(1, `hsla(${h}, ${s}%, 40%, 0)`);
            ctx.beginPath();
            ctx.arc(cx, cy, f.glowR, 0, Math.PI * 2);
            ctx.fillStyle = glow;
            ctx.fill();

            const mid = ctx.createRadialGradient(cx, cy, f.coreR * 0.8, cx, cy, f.glowR * 0.45);
            mid.addColorStop(0, `hsla(${h + 15}, 95%, 80%, ${a * 0.25})`);
            mid.addColorStop(1, `hsla(${h},      90%, 60%, 0)`);
            ctx.beginPath();
            ctx.arc(cx, cy, f.glowR * 0.45, 0, Math.PI * 2);
            ctx.fillStyle = mid;
            ctx.fill();

            const core = ctx.createRadialGradient(cx, cy, 0, cx, cy, f.coreR);
            core.addColorStop(0, `hsla(${h + 25}, 100%, 96%, ${a})`);
            core.addColorStop(0.5, `hsla(${h + 10}, 100%, 82%, ${a * 0.85})`);
            core.addColorStop(1, `hsla(${h},       95%, 65%, 0)`);
            ctx.beginPath();
            ctx.arc(cx, cy, f.coreR, 0, Math.PI * 2);
            ctx.fillStyle = core;
            ctx.fill();
        }

        canvas._animId = requestAnimationFrame(draw);
    }

    draw();
    canvas._ro = ro;
}

function gpStopFireflies(winId) {
    const canvas = document.getElementById(`gp-fireflies-${winId}`);
    if (!canvas) return;
    cancelAnimationFrame(canvas._animId);
    if (canvas._ro) canvas._ro.disconnect();
    canvas.remove();
}

/* ── gpSetSkin atualizado ── */
function gpSetSkin(skin, winId) {
    const el = document.getElementById(`glossplay-${winId}`);
    if (!el) return;
    el.classList.remove('skin-gp-default', 'skin-gp-cinema', 'skin-gp-aquarium', 'skin-gp-country');
    el.classList.add(skin);

    if (skin === 'skin-gp-country') {
        gpStartFireflies(winId);
    } else {
        gpStopFireflies(winId);
    }

    const menu = document.getElementById(`gp-skins-${winId}`);
    if (menu) menu.style.display = 'none';
}
        function initBreakout(winId) {
            const win = document.getElementById(winId);
            if (!win) return;
            const canvas = win.querySelector(`#br-canvas-${winId}`);
            if (!canvas) return;
            const ctx = canvas.getContext('2d');
            const W = canvas.width, H = canvas.height;

            unlockAchievement("break_first");

            if (win._brAnimId) { cancelAnimationFrame(win._brAnimId); win._brAnimId = null; }

            // ═══════════════════════════════════════════════════════
            //  AUDIO ENGINE — rich synthesized sound design
            // ═══════════════════════════════════════════════════════
            let audioCtx = null;
            function ensureAudio() {
                if (!audioCtx) try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { audioCtx = null; }
            }
            function masterGain() {
                if (!audioCtx) return null;
                const g = audioCtx.createGain(); g.gain.value = 0.6;
                g.connect(audioCtx.destination); return g;
            }
            function osc(freq, type, start, end, gainVal, dest) {
                if (!audioCtx) return;
                const o = audioCtx.createOscillator();
                const g = audioCtx.createGain();
                o.type = type; o.frequency.setValueAtTime(freq, audioCtx.currentTime + start);
                g.gain.setValueAtTime(gainVal, audioCtx.currentTime + start);
                g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + end);
                o.connect(g); g.connect(dest || audioCtx.destination);
                o.start(audioCtx.currentTime + start);
                o.stop(audioCtx.currentTime + end + 0.03);
            }
            function noise(dur, gainVal, dest) {
                if (!audioCtx) return;
                const buf = audioCtx.createBuffer(1, audioCtx.sampleRate * dur, audioCtx.sampleRate);
                const d = buf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
                const src = audioCtx.createBufferSource();
                const g = audioCtx.createGain(); const f = audioCtx.createBiquadFilter();
                src.buffer = buf; f.type = 'bandpass'; f.frequency.value = 800; f.Q.value = 1;
                g.gain.setValueAtTime(gainVal, audioCtx.currentTime);
                g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
                src.connect(f); f.connect(g); g.connect(dest || audioCtx.destination);
                src.start(); src.stop(audioCtx.currentTime + dur + 0.05);
            }
            function playPaddleHit() {
                const m = masterGain(); if (!m) return;
                osc(520, 'triangle', 0, 0.07, 0.14, m);
                osc(780, 'sine', 0, 0.05, 0.06, m);
            }
            function playBrickHit(color) {
                const m = masterGain(); if (!m) return;
                const freqMap = { '#ff8fa3': 260, '#ffd88f': 310, '#9fffbf': 370, '#bfe9ff': 440, '#d0b3ff': 520, '#a6fff1': 330, '#ffb347': 280, '#c0c0c0': 200 };
                const f = freqMap[color] || 300;
                osc(f, 'sawtooth', 0, 0.05, 0.09, m);
                osc(f * 1.5, 'triangle', 0, 0.09, 0.06, m);
                osc(f * 2, 'sine', 0.01, 0.12, 0.03, m);
            }
            function playArmoredHit() {
                const m = masterGain(); if (!m) return;
                noise(0.1, 0.18, m);
                osc(130, 'square', 0, 0.12, 0.08, m);
            }
            function playBrickExplode() {
                const m = masterGain(); if (!m) return;
                osc(80, 'sawtooth', 0, 0.22, 0.15, m);
                osc(160, 'square', 0, 0.15, 0.08, m);
                noise(0.2, 0.22, m);
                osc(600, 'sine', 0, 0.05, 0.04, m);
            }
            function playPowerCollect(type) {
                const m = masterGain(); if (!m) return;
                const arps = { duplicate: [660, 880, 1100], fire: [440, 550, 880], barrier: [330, 440, 660], wide: [520, 650, 780], slow: [300, 240, 180], laser: [800, 1000, 1200], bomb: [200, 150, 100], multi: [440, 550, 660, 880] };
                const seq = arps[type] || [660, 880];
                seq.forEach((f, i) => osc(f, 'sine', i * 0.055, i * 0.055 + 0.12, 0.08, m));
            }
            function playLoseLife() {
                const m = masterGain(); if (!m) return;
                osc(220, 'sawtooth', 0, 0.18, 0.12, m);
                osc(165, 'sawtooth', 0.08, 0.28, 0.10, m);
                osc(110, 'square', 0.16, 0.40, 0.08, m);
                noise(0.15, 0.09, m);
            }
            function playLevelClear() {
                const m = masterGain(); if (!m) return;
                [523, 659, 784, 1047].forEach((f, i) => { osc(f, 'sine', i * 0.09, i * 0.09 + 0.22, 0.10, m); osc(f * 0.5, 'triangle', i * 0.09, i * 0.09 + 0.22, 0.05, m); });
            }
            function playBossHit() {
                const m = masterGain(); if (!m) return;
                noise(0.08, 0.22, m);
                osc(180, 'square', 0, 0.14, 0.12, m);
                osc(240, 'sawtooth', 0.02, 0.10, 0.07, m);
            }
            function playBossDeath() {
                const m = masterGain(); if (!m) return;
                [200, 160, 120, 80, 60].forEach((f, i) => { osc(f, 'sawtooth', i * 0.06, i * 0.06 + 0.25, 0.14, m); noise(0.12, 0.12, m); });
            }
            function playLaserFire() {
                const m = masterGain(); if (!m) return;
                osc(1400, 'square', 0, 0.06, 0.08, m);
                osc(900, 'sine', 0.02, 0.08, 0.06, m);
            }

            // ═══════════════════════════════════════════════════════
            //  HELPERS
            // ═══════════════════════════════════════════════════════
            function randRange(a, b) { return Math.random() * (b - a) + a; }
            function randInt(a, b) { return Math.floor(Math.random() * (b - a + 1)) + a; }
            function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
            function rr(c, x, y, w, h, r) {
                c.beginPath(); c.moveTo(x + r, y);
                c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
                c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r);
                c.closePath();
            }
            function lerp(a, b, t) { return a + (b - a) * t; }

            // ═══════════════════════════════════════════════════════
            //  STATE
            // ═══════════════════════════════════════════════════════
            const st = {
                balls: [], bricks: [], shards: [], particles: [],
                powers: [], powerInsts: [], lasers: [],
                paddle: null, lives: 3, score: 0, level: 1,
                paused: false, screenFlash: 0, bossPhase: false,
                lastPowerSpawn: 0, nextPowerIn: randRange(28000, 48000),
                baseSpeed: 3.0, levelClearing: false, bossHits: 0,
                magnetBall: null, magnetActive: false
            };

            // ═══════════════════════════════════════════════════════
            //  LEVEL DEFINITIONS  — each level has a distinct mechanic
            // ═══════════════════════════════════════════════════════
            const LEVEL_DEFS = {
                // level: { rows, cols, mechanic, palette, brickH }
                1: { rows: 3, cols: 7, mechanic: 'classic', palette: ['#ff8fa3', '#ffd88f', '#9fffbf', '#bfe9ff', '#d0b3ff'], brickH: 26 },
                2: { rows: 4, cols: 8, mechanic: 'moving', palette: ['#ffd88f', '#ffb347', '#ff8c42', '#ff6f3c', '#c0392b'], brickH: 24 },
                3: { rows: 4, cols: 7, mechanic: 'armored', palette: ['#bfe9ff', '#89d4f5', '#4ab7f5', '#1a8fc7', '#0d5f8a'], brickH: 26 },
                4: { rows: 5, cols: 8, mechanic: 'explosive', palette: ['#d0b3ff', '#b07af5', '#8e44e0', '#6a23c0', '#420d9e'], brickH: 24 },
                5: { rows: 4, cols: 9, mechanic: 'boss', palette: ['#a6fff1', '#5ef5d4', '#20d4a8', '#0d9978', '#055a48'], brickH: 26 },
                6: { rows: 5, cols: 9, mechanic: 'mixed', palette: ['#ff8fa3', '#ffd88f', '#9fffbf', '#bfe9ff', '#d0b3ff', '#ffb347'], brickH: 24 },
                7: { rows: 5, cols: 10, mechanic: 'moving', palette: ['#ff6f3c', '#d0b3ff', '#5ef5d4', '#ffd88f', '#89d4f5'], brickH: 22 },
                8: { rows: 6, cols: 10, mechanic: 'armored', palette: ['#c0c0c0', '#a8a8a8', '#909090', '#787878', '#606060'], brickH: 24 },
            };
            function getLevelDef(lvl) { return LEVEL_DEFS[lvl] || { rows: 3 + lvl, cols: 6 + Math.floor(lvl / 2), mechanic: 'mixed', palette: ['#ff8fa3', '#ffd88f', '#9fffbf', '#bfe9ff', '#d0b3ff'], brickH: 24 }; }

            // ═══════════════════════════════════════════════════════
            //  PADDLE
            // ═══════════════════════════════════════════════════════
            class Paddle {
                constructor() { this.w = 120; this.h = 18; this.x = (W - this.w) / 2; this.y = H - 38; this.targetX = this.x; this.laserCooldown = 0; }
                moveTo(px) { this.targetX = clamp(px - this.w / 2, 6, W - this.w - 6); }
                update(dt) { this.x = lerp(this.x, this.targetX, clamp(dt * 0.35, 0, 1)); if (this.laserCooldown > 0) this.laserCooldown -= dt; }
                draw() {
                    // 1. Base - Teal-escuro (Glow removido)
                    ctx.save();
                    // ShadowColor e ShadowBlur foram removidos para eliminar o brilho
                    rr(ctx, this.x, this.y, this.w, this.h, 12);

                    const g = ctx.createLinearGradient(this.x, this.y, this.x, this.y + this.h);
                    // Mantendo a paleta teal-escuro original
                    g.addColorStop(0, '#0b6b67');
                    g.addColorStop(0.45, '#063a38');
                    g.addColorStop(1, '#021a19');

                    ctx.fillStyle = g;
                    ctx.fill();
                    ctx.restore();

                    // 2. Glossy Shine (Brilho superior sutil)
                    ctx.beginPath();
                    rr(ctx, this.x + 5, this.y + 2, this.w - 10, this.h * 0.42, 8);
                    ctx.fillStyle = 'rgba(255,255,255,0.11)';
                    ctx.fill();

                    // 3. Borda interna/Edge
                    ctx.strokeStyle = 'rgba(20,220,200,0.35)';
                    ctx.lineWidth = 1.5;
                    rr(ctx, this.x + 1, this.y + 1, this.w - 2, this.h - 2, 11);
                    ctx.stroke();

                    // 4. Indicador de Power-up (Opcional)
                    if (st.powerInsts.some(i => i.type === 'wide')) {
                        ctx.strokeStyle = 'rgba(255,220,60,0.6)';
                        ctx.lineWidth = 2;
                        rr(ctx, this.x + 2, this.y + 2, this.w - 4, this.h - 4, 10);
                        ctx.stroke();
                    }
                }
            }

            // ═══════════════════════════════════════════════════════
            //  BALL
            // ═══════════════════════════════════════════════════════
            let _bid = 0;
            class Ball {
                constructor(x, y, vx, vy, opts = {}) {
                    this.x = x; this.y = y; this.vx = vx; this.vy = vy; this.r = 8;
                    this.alpha = 1; this.isClone = !!opts.clone; this.piercing = !!opts.piercing;
                    this.color = opts.color || '#66d9ff'; this.fadeOut = false; this.removalTime = null;
                    this.id = ++_bid; this.trail = [];
                }
                update(dt) {
                    this.trail.push({ x: this.x, y: this.y, t: performance.now() });
                    if (this.trail.length > 12) this.trail.shift();
                    this.x += this.vx * dt; this.y += this.vy * dt;
                    if (this.x - this.r < 6) { this.x = 6 + this.r; this.vx *= -1; }
                    if (this.x + this.r > W - 6) { this.x = W - 6 - this.r; this.vx *= -1; }
                    if (this.y - this.r < 6) { this.y = 6 + this.r; this.vy *= -1; }
                }
                draw() {
                    // trail
                    const now = performance.now();
                    this.trail.forEach((p, i) => {
                        const age = (now - p.t) / 200;
                        const a = Math.max(0, (1 - age) * 0.18 * (i / this.trail.length));
                        ctx.beginPath(); ctx.arc(p.x, p.y, this.r * (0.3 + 0.5 * i / this.trail.length), 0, Math.PI * 2);
                        ctx.fillStyle = this.isClone ? `rgba(120,240,140,${a})` : `rgba(100,210,255,${a})`;
                        ctx.fill();
                    });
                    const g = ctx.createRadialGradient(this.x - 3, this.y - 3, this.r * 0.1, this.x, this.y, this.r);
                    if (this.isClone) { g.addColorStop(0, '#bfffb1'); g.addColorStop(1, '#1e7a3b'); }
                    else { g.addColorStop(0, this.color); g.addColorStop(1, '#052026'); }
                    ctx.globalAlpha = this.alpha;
                    ctx.save(); ctx.shadowColor = this.isClone ? '#7fe88a' : '#66d9ff'; ctx.shadowBlur = 10;
                    ctx.beginPath(); ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
                    ctx.fillStyle = g; ctx.fill(); ctx.restore();
                    // specular
                    ctx.beginPath(); ctx.ellipse(this.x - 2, this.y - 4, this.r * 0.45, this.r * 0.22, 0, 0, Math.PI * 2);
                    ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.fill();
                    ctx.globalAlpha = 1;
                    if (this.piercing) {
                        const t = (performance.now() % 300) / 300;
                        ctx.beginPath(); ctx.moveTo(this.x - this.vx * 2, this.y - this.vy * 2);
                        ctx.lineTo(this.x - this.vx * 9, this.y - this.vy * 9);
                        ctx.lineWidth = 4 + Math.sin(t * Math.PI * 2) * 2;
                        ctx.strokeStyle = `rgba(255,${100 + t * 120},40,0.28)`; ctx.stroke(); ctx.lineWidth = 1;
                    }
                }
            }

            // ═══════════════════════════════════════════════════════
            //  BRICK
            // ═══════════════════════════════════════════════════════
            class Brick {
                constructor(x, y, w, h, color, opts = {}) {
                    this.x = x; this.y = y; this.w = w; this.h = h; this.color = color;
                    this.type = opts.type || 'normal';   // normal | armored | explosive | moving | boss
                    this.hp = opts.hp || 1;
                    this.maxHp = this.hp;
                    this.dir = opts.dir || 1; this.speed = opts.speed || 0;
                    this.originX = x; this.moveRange = opts.moveRange || 0;
                    this.flashTimer = 0;
                }
                update(dt) {
                    if (this.type === 'moving' || this.speed > 0) {
                        this.x += this.dir * this.speed * dt;
                        if (this.x < 10) { this.x = 10; this.dir = 1; }
                        if (this.x + this.w > W - 10) { this.x = W - 10 - this.w; this.dir = -1; }
                    }
                    if (this.flashTimer > 0) this.flashTimer -= dt;
                }
                draw() {
                    ctx.save();
                    const damage = (this.maxHp - this.hp) / this.maxHp;
                    let topColor = this.color;
                    if (this.type === 'armored') topColor = '#b0c4d8';
                    if (this.type === 'explosive') topColor = '#ff6030';
                    if (this.type === 'boss') topColor = '#ff2244';

                    rr(ctx, this.x, this.y, this.w, this.h, 8);
                    const g = ctx.createLinearGradient(this.x, this.y, this.x, this.y + this.h);
                    g.addColorStop(0, '#ffffff14'); g.addColorStop(0.15, topColor); g.addColorStop(1, '#00000050');
                    ctx.fillStyle = g; ctx.fill();

                    // damage cracks on armored/boss
                    if (damage > 0 && (this.type === 'armored' || this.type === 'boss')) {
                        ctx.globalAlpha = damage * 0.7;
                        ctx.strokeStyle = 'rgba(0,0,0,0.85)'; ctx.lineWidth = 1.2;
                        const cx = this.x + this.w / 2, cy = this.y + this.h / 2;
                        ctx.beginPath(); ctx.moveTo(cx - 8, cy - 4); ctx.lineTo(cx + 5, cy + 6); ctx.stroke();
                        ctx.beginPath(); ctx.moveTo(cx + 6, cy - 6); ctx.lineTo(cx - 4, cy + 5); ctx.stroke();
                        ctx.globalAlpha = 1;
                    }

                    // explosive dot
                    if (this.type === 'explosive') {
                        ctx.beginPath(); ctx.arc(this.x + this.w / 2, this.y + this.h / 2, 5, 0, Math.PI * 2);
                        ctx.fillStyle = 'rgba(255,200,60,0.9)'; ctx.fill();
                    }

                    // boss HP bar
                    if (this.type === 'boss') {
                        const bx = this.x + 4, by = this.y + this.h - 8, bw = this.w - 8, bh = 4;
                        ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fillRect(bx, by, bw, bh);
                        ctx.fillStyle = `hsl(${(this.hp / this.maxHp) * 120},90%,50%)`;
                        ctx.fillRect(bx, by, bw * (this.hp / this.maxHp), bh);
                    }

                    // flash
                    if (this.flashTimer > 0) {
                        rr(ctx, this.x, this.y, this.w, this.h, 8);
                        ctx.fillStyle = `rgba(255,255,255,${this.flashTimer / 8})`;
                        ctx.fill();
                    }

                    // shine
                    ctx.beginPath(); rr(ctx, this.x + 5, this.y + 3, this.w - 10, 8, 6);
                    ctx.fillStyle = 'rgba(255,255,255,0.13)'; ctx.fill();
                    ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 1.5;
                    rr(ctx, this.x + 1, this.y + 1, this.w - 2, this.h - 2, 7); ctx.stroke();
                    ctx.restore();
                }
            }

            // ═══════════════════════════════════════════════════════
            //  SHARD / PARTICLE
            // ═══════════════════════════════════════════════════════
            class Shard {
                constructor(x, y, pts, angle, vx, vy, life, color) {
                    this.x = x; this.y = y; this.pts = pts; this.angle = angle;
                    this.vx = vx; this.vy = vy; this.life = life; this.alpha = 1;
                    this.spin = randRange(-4, 4); this.color = color;
                }
                update(dt) {
                    this.x += this.vx * dt; this.y += this.vy * dt;
                    this.angle += this.spin * dt; this.vy += 0.045 * dt; this.life -= dt;
                    if (this.life < 0) this.alpha = Math.max(0, this.alpha - 0.05 * dt);
                }
                draw() {
                    ctx.save(); ctx.globalAlpha = this.alpha;
                    ctx.translate(this.x, this.y); ctx.rotate(this.angle * Math.PI / 180);
                    ctx.beginPath(); ctx.moveTo(this.pts[0][0], this.pts[0][1]);
                    for (let i = 1; i < this.pts.length; i++) ctx.lineTo(this.pts[i][0], this.pts[i][1]);
                    ctx.closePath(); ctx.fillStyle = this.color + 'bb'; ctx.fill();
                    ctx.strokeStyle = 'rgba(0,0,0,0.18)'; ctx.lineWidth = 1; ctx.stroke();
                    ctx.restore(); ctx.globalAlpha = 1;
                }
            }
            class Particle {
                constructor(x, y, vx, vy, r, color, life) {
                    this.x = x; this.y = y; this.vx = vx; this.vy = vy; this.r = r;
                    this.color = color; this.life = life; this.maxLife = life; this.alpha = 1;
                }
                update(dt) {
                    this.x += this.vx * dt; this.y += this.vy * dt;
                    this.vy += 0.06 * dt; this.life -= dt;
                    this.alpha = Math.max(0, this.life / this.maxLife);
                }
                draw() {
                    ctx.save(); ctx.globalAlpha = this.alpha;
                    ctx.beginPath(); ctx.arc(this.x, this.y, this.r * this.alpha, 0, Math.PI * 2);
                    ctx.fillStyle = this.color; ctx.fill();
                    ctx.restore(); ctx.globalAlpha = 1;
                }
            }

            // ═══════════════════════════════════════════════════════
            //  LASER
            // ═══════════════════════════════════════════════════════
            class Laser {
                constructor(x, y) { this.x = x; this.y = y; this.vy = -9; this.w = 4; this.h = 18; this.alive = true; }
                update(dt) { this.y += this.vy * dt; if (this.y + this.h < 0) this.alive = false; }
                draw() {
                    ctx.save();
                    ctx.shadowColor = '#ffe140'; ctx.shadowBlur = 10;
                    const g = ctx.createLinearGradient(0, this.y, 0, this.y + this.h);
                    g.addColorStop(0, '#fff5a0'); g.addColorStop(1, '#ffaa00');
                    rr(ctx, this.x - this.w / 2, this.y, this.w, this.h, 2);
                    ctx.fillStyle = g; ctx.fill(); ctx.restore();
                }
            }

            // ═══════════════════════════════════════════════════════
            //  POWER DROP
            // ═══════════════════════════════════════════════════════
            const POWER_TYPES = ['duplicate', 'fire', 'barrier', 'wide', 'slow', 'laser', 'bomb', 'multi'];
            let _pid = 0;
            class Power {
                constructor(x, y, type) { this.x = x; this.y = y; this.type = type; this.vy = 1.1; this.r = 14; this.collected = false; this.id = ++_pid; this.pulse = Math.random() * Math.PI * 2; }
                update(dt) { if (!this.collected) { this.y += this.vy * dt; this.pulse += dt * 0.07; } }
                draw() { drawPowerIcon(ctx, this.x, this.y + Math.sin(this.pulse) * 3, this.r, this.type); }
            }

            const POWER_META = {
                duplicate: { label: '2x', grad: ['#bfffb1', '#1e7a3b'], text: '2×' },
                fire: { label: 'F', grad: ['#ffd1a3', '#7a2b00'], text: 'F' },
                barrier: { label: 'B', grad: ['#bfe9ff', '#04314a'], text: 'B' },
                wide: { label: 'W', grad: ['#fff08a', '#7a6600'], text: '━' },
                slow: { label: 'S', grad: ['#c0e8ff', '#003366'], text: 'S' },
                laser: { label: 'L', grad: ['#fffaaa', '#5a4000'], text: 'L' },
                bomb: { label: 'X', grad: ['#ffcba0', '#4a1000'], text: 'X' },
                multi: { label: 'M', grad: ['#ffb3e6', '#5a004a'], text: '✦' },
            };
            function drawPowerIcon(c, x, y, r, type) {
                const m = POWER_META[type] || POWER_META.duplicate;
                c.save();
                c.shadowColor = m.grad[0]; c.shadowBlur = 8;
                const g = c.createRadialGradient(x - 3, y - 3, r * 0.12, x, y, r);
                g.addColorStop(0, m.grad[0]); g.addColorStop(1, m.grad[1]);
                c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fillStyle = g; c.fill();
                c.beginPath(); c.arc(x - 3, y - 5, r * 0.45, Math.PI * 0.7, Math.PI * 1.9);
                c.fillStyle = 'rgba(255,255,255,0.18)'; c.fill();
                c.fillStyle = 'rgba(255,255,255,0.95)'; c.font = `bold ${r > 12 ? 11 : 9}px monospace`;
                c.textAlign = 'center'; c.textBaseline = 'middle';
                c.fillText(m.label, x, y + 1);
                c.restore();
            }

            // ═══════════════════════════════════════════════════════
            //  INIT LEVEL
            // ═══════════════════════════════════════════════════════
            function initLevel(lvl) {
                st.bricks = []; st.powers = []; st.shards = []; st.balls = [];
                st.particles = []; st.lasers = []; st.powerInsts = [];
                st.lives = 3; st.score = 0; st.level = lvl || 1;

                if (st.level >= 5) unlockAchievement("break_level5");

                st.levelClearing = false; st.bossPhase = false; st.bossHits = 0;
                st.baseSpeed = 2.6 + (st.level - 1) * 0.55;
                st.paddle = new Paddle();

                updateHUD();

                const def = getLevelDef(st.level);
                const { rows, cols, mechanic, palette, brickH } = def;
                const gap = 5, padX = 28, padY = 44;
                const bw = Math.floor((W - padX * 2 - gap * (cols - 1)) / cols);

                if (mechanic === 'boss') {
                    // Boss brick + normal bricks underneath
                    const bossW = W - padX * 2;
                    const bossH = 44;
                    const bb = new Brick(padX, padY, bossW, bossH, '#ff2244', { type: 'boss', hp: 8, maxHp: 8 });
                    st.bricks.push(bb);
                    for (let r = 1; r < rows; r++) for (let c = 0; c < cols; c++) {
                        st.bricks.push(new Brick(padX + c * (bw + gap), padY + bossH + 10 + r * (brickH + gap), bw, brickH, palette[(r + c) % palette.length]));
                    }
                } else {
                    for (let r = 0; r < rows; r++) {
                        for (let c = 0; c < cols; c++) {
                            const x = padX + c * (bw + gap), y = padY + r * (brickH + gap);
                            const color = palette[(r + c) % palette.length];
                            let type = 'normal', hp = 1, speed = 0, dir = 1, moveRange = 0;

                            if (mechanic === 'moving' || mechanic === 'mixed') {
                                if (r % 2 === 1) { type = 'moving'; speed = randRange(0.5, 1.2) * (r % 3 === 0 ? 1.5 : 1); dir = c % 2 === 0 ? 1 : -1; }
                            }
                            if (mechanic === 'armored' || mechanic === 'mixed') {
                                if (Math.random() < (mechanic === 'armored' ? 0.45 : 0.2)) { type = 'armored'; hp = 2; }
                            }
                            if (mechanic === 'explosive') {
                                if (Math.random() < 0.22) type = 'explosive';
                            }
                            if (mechanic === 'mixed' && Math.random() < 0.08) type = 'explosive';

                            st.bricks.push(new Brick(x, y, bw, brickH, color, { type, hp, speed, dir, moveRange }));
                        }
                    }
                }

                spawnBall(W / 2, H - 70, st.baseSpeed * (Math.random() > 0.5 ? 0.68 : -0.68), -st.baseSpeed);
                st.lastPowerSpawn = performance.now();
                st.nextPowerIn = randRange(30000, 52000);
                updatePowersUI();
            }

            function updateHUD() {
                const L = win.querySelector(`#br-lives-${winId}`);
                const LV = win.querySelector(`#br-level-${winId}`);
                const SC = win.querySelector(`#br-score-${winId}`);
                if (st.score >= 50) unlockAchievement("break_50");
                if (st.score >= 200) unlockAchievement("break_200");
                if (st.score >= 500) unlockAchievement("break_master");
                if (L) L.textContent = st.lives;
                if (LV) LV.textContent = st.level;
                if (SC) SC.textContent = `${st.score} (recorde ${gameRecord('breakout', st.score)})`;
            }

            function spawnBall(x, y, vx, vy, opts) { const b = new Ball(x, y, vx, vy, opts || {}); st.balls.push(b); return b; }

            // ═══════════════════════════════════════════════════════
            //  POWER LOGIC
            // ═══════════════════════════════════════════════════════
            function collectPower(p) {
                p.collected = true;
                ensureAudio(); playPowerCollect(p.type);
                spawnParticles(p.x, p.y, 14, POWER_META[p.type]?.grad[0] || '#fff', 2.5);
                const now = performance.now(), dur = 22000;

                function addOrExtend(type, factory) {
                    const ex = st.powerInsts.find(i => i.type === type);
                    if (ex) { ex.expiresAt = Math.min(now + dur * 1.4, ex.expiresAt + dur * 0.6); return true; }
                    const inst = factory(); inst.type = type; inst.expiresAt = now + dur; st.powerInsts.push(inst); return false;
                }

                if (p.type === 'duplicate') {
                    if (!addOrExtend('duplicate', () => {
                        const clones = [];
                        st.balls.forEach(b => { if (!b.isClone) clones.push(spawnBall(b.x + 12, b.y - 6, -b.vx * 0.9, b.vy, { clone: true, color: '#7fe88a' })); });
                        return { clones, onEnd() { this.clones.forEach(c => { c.fadeOut = true; c.removalTime = performance.now() + 800; }); } };
                    })) { }

                } else if (p.type === 'fire') {
                    addOrExtend('fire', () => {
                        st.balls.forEach(b => b.piercing = true);
                        return { onEnd() { st.balls.forEach(b => b.piercing = false); } };
                    });

                } else if (p.type === 'barrier') {
                    addOrExtend('barrier', () => ({ expiresAt: now + dur * 2.2, onEnd() { } }));

                } else if (p.type === 'wide') {
                    addOrExtend('wide', () => {
                        const orig = st.paddle.w;
                        st.paddle.w = Math.min(220, st.paddle.w * 1.7);
                        return { onEnd() { if (st.paddle) st.paddle.w = orig; } };
                    });

                } else if (p.type === 'slow') {
                    addOrExtend('slow', () => {
                        st.balls.forEach(b => { b.vx *= 0.48; b.vy *= 0.48; });
                        return { onEnd() { st.balls.forEach(b => { const sp = Math.hypot(b.vx, b.vy); if (sp > 0) { const t = st.baseSpeed / sp; b.vx *= t; b.vy *= t; } }); } };
                    });

                } else if (p.type === 'laser') {
                    addOrExtend('laser', () => ({ onEnd() { } }));

                } else if (p.type === 'bomb') {
                    // Immediate: explode all bricks in a radius around a random brick
                    const targets = st.bricks.filter(b => b.type !== 'boss').slice(0, 8);
                    targets.forEach(b => destroyBrick(b, true));
                    st.bricks = st.bricks.filter(b => !targets.includes(b));
                    playBrickExplode();
                    st.screenFlash = 8;

                } else if (p.type === 'multi') {
                    // Spawn 2 extra balls in spread directions
                    const base = st.balls[0] || { x: W / 2, y: H / 2, vx: 0, vy: -st.baseSpeed };
                    const sp = Math.hypot(base.vx, base.vy) || st.baseSpeed;
                    for (let i = 0; i < 2; i++) {
                        const a = Math.atan2(base.vy, base.vx) + (i === 0 ? 0.6 : -0.6);
                        spawnBall(base.x, base.y, Math.cos(a) * sp, Math.sin(a) * sp, { color: '#ffb3e6' });
                    }
                }
            }

            function updatePowersUI() {
                const now = performance.now();
                const expired = st.powerInsts.filter(i => i.expiresAt <= now);
                st.powerInsts = st.powerInsts.filter(i => i.expiresAt > now);
                expired.forEach(i => { if (i.onEnd) i.onEnd(); });
                const el = win.querySelector(`#br-powers-${winId}`);
                if (!el) return;
                el.innerHTML = '';
                st.powerInsts.forEach(inst => {
                    const rem = Math.max(0, (inst.expiresAt - now) / 1000);
                    const cv = document.createElement('canvas'); cv.width = 26; cv.height = 26;
                    drawPowerIcon(cv.getContext('2d'), 13, 13, 11, inst.type);
                    const label = document.createElement('span');
                    label.style.cssText = 'font-size:10px;color:#9fd;font-family:monospace;';
                    const names = { duplicate: '2x', fire: 'Fogo', barrier: 'Barreira', wide: 'Largo', slow: 'Lento', laser: 'Laser', bomb: 'Bomba', multi: 'Multi' };
                    label.textContent = (names[inst.type] || inst.type) + ' ' + rem.toFixed(1) + 's';
                    const slot = document.createElement('div');
                    slot.style.cssText = 'display:flex;align-items:center;gap:4px;background:#081725;padding:2px 6px;border-radius:8px;';
                    slot.appendChild(cv); slot.appendChild(label); el.appendChild(slot);
                });
            }

            // ═══════════════════════════════════════════════════════
            //  COLLISIONS
            // ═══════════════════════════════════════════════════════
            function rectCircle(rect, ball) {
                const dx = Math.abs(ball.x - (rect.x + rect.w / 2));
                const dy = Math.abs(ball.y - (rect.y + rect.h / 2));
                if (dx > rect.w / 2 + ball.r || dy > rect.h / 2 + ball.r) return false;
                if (dx <= rect.w / 2 || dy <= rect.h / 2) return true;
                return (dx - rect.w / 2) ** 2 + (dy - rect.h / 2) ** 2 <= ball.r ** 2;
            }

            function createShards(br, count = 8) {
                for (let k = 0; k < count; k++) {
                    const cx = br.x + Math.random() * br.w;
                    const cy = br.y + Math.random() * br.h;
                    const pts = []; const n = randInt(3, 6);
                    for (let v = 0; v < n; v++) {
                        const ang = (Math.PI * 2 / n) * v + randRange(-0.5, 0.5);
                        pts.push([Math.cos(ang) * randRange(2, br.w / 5), Math.sin(ang) * randRange(2, br.h / 2.5)]);
                    }
                    st.shards.push(new Shard(cx, cy, pts, randRange(-30, 30), randRange(-1.8, 1.8), randRange(-3, -0.4), randRange(400, 1100), br.color));
                }
            }

            function spawnParticles(x, y, n, color, speed = 2) {
                for (let i = 0; i < n; i++) {
                    const a = Math.random() * Math.PI * 2, s = randRange(0.5, speed);
                    st.particles.push(new Particle(x, y, Math.cos(a) * s, Math.sin(a) * s, randRange(1.5, 4), color, randRange(300, 700)));
                }
            }

            function explodeBrick(epicenterBrick) {
                // Destroy all bricks within radius of explosive brick
                const ex = epicenterBrick.x + epicenterBrick.w / 2, ey = epicenterBrick.y + epicenterBrick.h / 2;
                const radius = 80;
                const toRemove = [];
                st.bricks.forEach(b => {
                    if (b === epicenterBrick) return;
                    const bx = b.x + b.w / 2, by = b.y + b.h / 2;
                    if (Math.hypot(bx - ex, by - ey) < radius) toRemove.push(b);
                });
                toRemove.forEach(b => destroyBrick(b, true));
                st.bricks = st.bricks.filter(b => !toRemove.includes(b));
                st.screenFlash = 6;
                spawnParticles(ex, ey, 22, '#ff8040', 3.5);
            }

            function destroyBrick(br, silent = false) {
                createShards(br, br.type === 'boss' ? 14 : br.type === 'armored' ? 10 : 7);
                spawnParticles(br.x + br.w / 2, br.y + br.h / 2, 8, br.color, 2);
                st.score += br.type === 'boss' ? 50 : br.type === 'armored' ? 25 : 10;
                updateHUD();
                if (!silent) {
                    ensureAudio();
                    if (br.type === 'boss') playBossHit();
                    else if (br.type === 'armored') playArmoredHit();
                    else if (br.type === 'explosive') playBrickExplode();
                    else playBrickHit(br.color);
                }
            }

            // ═══════════════════════════════════════════════════════
            //  UPDATE
            // ═══════════════════════════════════════════════════════
            function update(now, dt) {
                if (st.levelClearing) return;

                // Spawn power-up (max 2 on field, less frequent)
                if (now - st.lastPowerSpawn >= st.nextPowerIn && st.powers.length < 2) {
                    const type = POWER_TYPES[randInt(0, POWER_TYPES.length - 1)];
                    st.powers.push(new Power(randRange(50, W - 50), -24, type));
                    st.lastPowerSpawn = now;
                    st.nextPowerIn = randRange(32000 + st.level * 3000, 55000 + st.level * 5000);
                }

                // Powers
                st.powers.forEach(p => p.update(dt));
                st.powers.forEach(p => {
                    if (p.collected) return;
                    const pd = st.paddle;
                    if (p.y + p.r >= pd.y && p.y - p.r <= pd.y + pd.h && p.x > pd.x && p.x < pd.x + pd.w) collectPower(p);
                });
                st.powers = st.powers.filter(p => !p.collected && p.y < H + 36);

                // Paddle update
                if (st.paddle) st.paddle.update(dt);

                // Lasers (from laser power)
                if (st.powerInsts.some(i => i.type === 'laser') && st.paddle && st.paddle.laserCooldown <= 0) {
                    st.lasers.push(new Laser(st.paddle.x + st.paddle.w / 2 - 8, st.paddle.y - 18));
                    st.lasers.push(new Laser(st.paddle.x + st.paddle.w / 2 + 6, st.paddle.y - 18));
                    st.paddle.laserCooldown = 22;
                    ensureAudio(); playLaserFire();
                }
                st.lasers.forEach(l => {
                    l.update(dt);
                    for (let j = st.bricks.length - 1; j >= 0; j--) {
                        const b = st.bricks[j];
                        if (l.x >= b.x && l.x <= b.x + b.w && l.y <= b.y + b.h && l.y + l.h >= b.y) {
                            b.hp--; b.flashTimer = 6;
                            if (b.hp <= 0) {
                                if (b.type === 'explosive') explodeBrick(b);
                                destroyBrick(b); st.bricks.splice(j, 1);
                            } else {
                                ensureAudio(); playArmoredHit();
                            }
                            l.alive = false; break;
                        }
                    }
                });
                st.lasers = st.lasers.filter(l => l.alive);

                // Moving bricks
                st.bricks.forEach(b => b.update(dt));

                // Balls
                for (let i = st.balls.length - 1; i >= 0; i--) {
                    const b = st.balls[i]; b.update(dt);
                    const pd = st.paddle;

                    // Paddle collision
                    if (b.vy > 0 && b.y + b.r >= pd.y && b.y - b.r <= pd.y + pd.h && b.x > pd.x && b.x < pd.x + pd.w) {
                        const hit = (b.x - (pd.x + pd.w / 2)) / (pd.w / 2);
                        const sp = Math.hypot(b.vx, b.vy) || 0.0001;
                        const ang = hit * Math.PI * 0.42;
                        b.vx = sp * Math.sin(ang); b.vy = -Math.abs(sp * Math.cos(ang));
                        ensureAudio(); playPaddleHit();
                        spawnParticles(b.x, pd.y, 4, '#0ef', 1.5);
                    }

                    // Brick collision
                    for (let j = st.bricks.length - 1; j >= 0; j--) {
                        const br = st.bricks[j];
                        if (!rectCircle(br, b)) continue;
                        br.hp--; br.flashTimer = 8;

                        if (br.hp <= 0) {
                            const wasExplosive = br.type === 'explosive';
                            destroyBrick(br); st.bricks.splice(j, 1);
                            if (wasExplosive) explodeBrick(br);
                        } else {
                            ensureAudio(); playArmoredHit();
                        }

                        if (!b.piercing) {
                            // Determine bounce axis
                            const bCenterX = br.x + br.w / 2, bCenterY = br.y + br.h / 2;
                            const overlapX = (br.w / 2 + b.r) - Math.abs(b.x - bCenterX);
                            const overlapY = (br.h / 2 + b.r) - Math.abs(b.y - bCenterY);
                            if (overlapX < overlapY) b.vx *= -1; else b.vy *= -1;
                        }
                        break;
                    }

                    // Ball out of bounds
                    if (b.y - b.r > H) {
                        const hasBarrier = st.powerInsts.some(i => i.type === 'barrier');
                        if (hasBarrier) { b.vy *= -1; b.y = H - 44; spawnParticles(b.x, H - 26, 8, '#78d2ff', 2); }
                        else st.balls.splice(i, 1);
                    }
                }

                // Fade-out clones
                const now2 = performance.now();
                st.balls = st.balls.filter(b => {
                    if (b.fadeOut) {
                        if (now2 > b.removalTime) return false;
                        b.alpha = Math.max(0, (b.removalTime - now2) / 800);
                    }
                    return true;
                });

                // Lose life
                if (st.balls.length === 0) {
                    st.lives--;
                    updateHUD();
                    ensureAudio(); playLoseLife();
                    st.screenFlash = 12;
                    if (st.lives <= 0) { initLevel(1); return; }
                    else spawnBall(W / 2, H - 70, st.baseSpeed * (Math.random() > 0.5 ? 0.68 : -0.68), -st.baseSpeed);
                }

                // Particles / shards
                st.shards.forEach(s => s.update(dt));
                st.shards = st.shards.filter(s => s.alpha > 0.01);
                st.particles.forEach(p => p.update(dt));
                st.particles = st.particles.filter(p => p.alpha > 0.01);

                // Level clear
                if (st.bricks.length === 0 && !st.levelClearing) {
                    st.levelClearing = true;

                    // conquista de fase perfeita
                    if (st.lives === 3) {
                        unlockAchievement("break_no_miss");
                    }

                    ensureAudio(); playLevelClear();
                    st.screenFlash = 20;

                    setTimeout(() => initLevel(st.level >= 8 ? 1 : st.level + 1), 1400);
                    return;
                }

                // Speed normalize
                const target = st.baseSpeed + (st.level - 1) * 0.28;
                st.balls.forEach(b => {
                    if (b.fadeOut) return;
                    const sp = Math.hypot(b.vx, b.vy);
                    if (sp > 0 && sp < target * 0.92) { b.vx *= target / sp; b.vy *= target / sp; }
                    if (sp > target * 1.6) { b.vx *= target * 1.4 / sp; b.vy *= target * 1.4 / sp; }
                });

                // Screen flash decay
                if (st.screenFlash > 0) st.screenFlash -= dt * 0.5;

                updatePowersUI();
            }

            // ═══════════════════════════════════════════════════════
            //  RENDER
            // ═══════════════════════════════════════════════════════
            function render() {
                ctx.clearRect(0, 0, W, H);

                // Background gradient
                const bg = ctx.createLinearGradient(0, 0, 0, H);
                bg.addColorStop(0, '#010b18'); bg.addColorStop(0.5, '#020d1f'); bg.addColorStop(1, '#000508');
                ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

                // Subtle grid lines
                ctx.strokeStyle = 'rgba(0,120,200,0.035)'; ctx.lineWidth = 1;
                for (let x = 0; x < W; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
                for (let y = 0; y < H; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

                // Particles (behind bricks)
                st.particles.forEach(p => p.draw());
                st.shards.forEach(s => s.draw());

                // Bricks
                st.bricks.forEach(b => b.draw());

                // Powers
                st.powers.forEach(p => p.draw());

                // Lasers
                st.lasers.forEach(l => l.draw());

                // Balls
                st.balls.forEach(b => b.draw());

                // Paddle
                if (st.paddle) st.paddle.draw();

                // Barrier glow line
                if (st.powerInsts.some(i => i.type === 'barrier')) {
                    const t = (performance.now() % 2000) / 2000;
                    ctx.fillStyle = `rgba(100,200,255,${0.04 + Math.sin(t * Math.PI * 2) * 0.02})`;
                    ctx.fillRect(0, H - 26, W, 26);
                    ctx.strokeStyle = `rgba(100,200,255,${0.3 + Math.sin(t * Math.PI * 2) * 0.15})`;
                    ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, H - 26); ctx.lineTo(W, H - 26); ctx.stroke();
                }

                // Screen flash
                if (st.screenFlash > 0.1) {
                    const fAlpha = Math.min(0.38, st.screenFlash * 0.025);
                    ctx.fillStyle = `rgba(180,230,255,${fAlpha})`;
                    ctx.fillRect(0, 0, W, H);
                }

                // Level clearing overlay
                if (st.levelClearing) {
                    ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(0, 0, W, H);
                    ctx.save();
                    ctx.shadowColor = '#0ef'; ctx.shadowBlur = 30;
                    ctx.fillStyle = '#0ef'; ctx.font = 'bold 36px monospace';
                    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                    ctx.fillText('FASE LIMPA!', W / 2, H / 2 - 16);
                    ctx.fillStyle = 'rgba(200,255,240,0.7)'; ctx.font = '16px monospace';
                    ctx.fillText('Próxima fase...', W / 2, H / 2 + 22);
                    ctx.restore();
                }
            }

            // ═══════════════════════════════════════════════════════
            //  LOOP
            // ═══════════════════════════════════════════════════════
            let lastTS = performance.now();
            function loop(ts) {
                if (!win.isConnected) return;
                if (!st.paused) {
                    const dt = clamp((ts - lastTS) * 0.06, 0.1, 4);
                    lastTS = ts;
                    update(ts, dt); render();
                }
                win._brAnimId = requestAnimationFrame(loop);
            }

            // ═══════════════════════════════════════════════════════
            //  INPUT
            // ═══════════════════════════════════════════════════════
            canvas.onmousemove = e => {
                const r = canvas.getBoundingClientRect();
                if (st.paddle) st.paddle.moveTo((e.clientX - r.left) * (W / r.width));
            };
            canvas.ontouchmove = e => {
                e.preventDefault();
                const r = canvas.getBoundingClientRect();
                if (st.paddle) st.paddle.moveTo((e.touches[0].clientX - r.left) * (W / r.width));
            };
            canvas.onclick = () => {
                ensureAudio();
                if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
            };
            window.addEventListener('keydown', function brKeys(e) {
                if (e.key === 'p' || e.key === 'P') st.paused = !st.paused;
                if (!win.isConnected) window.removeEventListener('keydown', brKeys);
            });

            // ═══════════════════════════════════════════════════════
            //  START
            // ═══════════════════════════════════════════════════════
            initLevel(1);
            lastTS = performance.now();
            win._brAnimId = requestAnimationFrame(loop);
        }

        function initPaint(winId) {
            const win = document.getElementById(winId);
            if (!win) return;

            const canvas = win.querySelector(`#cvs-${winId}`);
            const ctx = canvas.getContext('2d', { willReadFrequently: true });

            // Estado do App
            let tool = 'pen';
            let color = '#000000';
            let size = 5;
            let drawing = false;
            let startX = 0, startY = 0;

            // Histórico para Undo
            let history = [];
            const maxHistory = 20;

            // Elementos da UI
            const sizeInput = win.querySelector(`#size-${winId}`);
            const colorPreview = win.querySelector(`#current-color-${winId}`);
            const dotPreview = win.querySelector(`#dot-${winId}`);

            // Salvar estado inicial
            saveState();

            /* ---------------- AUXILIARES ---------------- */

            function saveState() {
                if (history.length >= maxHistory) history.shift();
                history.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
            }

            function undo() {
                if (history.length > 1) {
                    history.pop(); // Remove estado atual
                    const previous = history[history.length - 1];
                    ctx.putImageData(previous, 0, 0);
                }
            }

            function updatePreview() {
                dotPreview.style.width = `${size}px`;
                dotPreview.style.height = `${size}px`;
                dotPreview.style.background = color;
            }

            /* ---------------- EVENTOS UI ---------------- */

            // Ferramentas
            win.querySelectorAll('.paint-btn').forEach(btn => {
                btn.onclick = () => {
                    win.querySelectorAll('.paint-btn').forEach(b => b.classList.remove('active', 'bg-gray-300'));
                    btn.classList.add('active', 'bg-gray-300');
                    tool = btn.dataset.tool;
                };
            });

            // Paleta
            win.querySelector(`#palette-${winId}`).onclick = e => {
                const target = e.target.closest('.paint-color');
                if (target) {
                    color = target.dataset.color;
                    colorPreview.style.background = color;
                    updatePreview();
                }
            };

            // Tamanho
            sizeInput.oninput = () => {
                size = parseInt(sizeInput.value);
                updatePreview();
            };

            // Botões de Menu
            win.querySelector(`#btn-undo-${winId}`).onclick = undo;
            win.querySelector(`#btn-clear-${winId}`).onclick = () => {
                saveState();
                ctx.fillStyle = '#ffffff';
                ctx.fillRect(0, 0, canvas.width, canvas.height);
            };
            win.querySelector(`#btn-download-${winId}`).onclick = () => {
                const link = document.createElement('a');
                link.download = `paint-${Date.now()}.png`;
                link.href = canvas.toDataURL();
                link.click();
            };

            /* ---------------- ATALHOS TECLADO ---------------- */
            const handleKeyDown = (e) => {
                if (e.ctrlKey && e.key === 'z') { e.preventDefault(); undo(); }
                if (e.key === 'p') win.querySelector('[data-tool="pen"]').click();
                if (e.key === 'e') win.querySelector('[data-tool="eraser"]').click();
                if (e.key === 'f') win.querySelector('[data-tool="fill"]').click();
                if (e.key === 'r') win.querySelector('[data-tool="rect"]').click();
                if (e.key === 'c') win.querySelector('[data-tool="circle"]').click();
            };
            window.addEventListener('keydown', handleKeyDown);

            /* ---------------- LÓGICA DO CANVAS ---------------- */
            let snapshot = null;

            const getPos = (e) => {
                const r = canvas.getBoundingClientRect();
                return {
                    x: (e.clientX - r.left) * (canvas.width / r.width),
                    y: (e.clientY - r.top) * (canvas.height / r.height)
                };
            };

            canvas.onmousedown = e => {
                drawing = true;
                const pos = getPos(e);
                startX = pos.x;
                startY = pos.y;

                unlockAchievement("paint_artist");

                saveState(); // Salva antes de começar a alteração

                if (tool === 'fill') {
                    floodFill(Math.floor(startX), Math.floor(startY));
                    drawing = false;
                    return;
                }

                snapshot = ctx.getImageData(0, 0, canvas.width, canvas.height);

                ctx.lineWidth = size;
                ctx.lineCap = 'round';
                ctx.lineJoin = 'round';
                ctx.strokeStyle = color;
                ctx.fillStyle = color;

                if (tool === 'pen') {
                    ctx.beginPath();
                    ctx.moveTo(startX, startY);
                }
            };

            canvas.onmousemove = e => {
                if (!drawing) return;
                const pos = getPos(e);
                const x = pos.x;
                const y = pos.y;

                if (tool === 'pen') {
                    ctx.lineTo(x, y);
                    ctx.stroke();
                }
                else if (tool === 'eraser') {
                    ctx.globalCompositeOperation = 'destination-out';
                    ctx.beginPath();
                    ctx.arc(x, y, size / 2, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.globalCompositeOperation = 'source-over';
                }
                else if (tool === 'rect' || tool === 'circle') {
                    ctx.putImageData(snapshot, 0, 0);
                    const w = x - startX;
                    const h = y - startY;

                    if (tool === 'rect') {
                        ctx.strokeRect(startX, startY, w, h);
                    } else {
                        ctx.beginPath();
                        ctx.ellipse(startX + w / 2, startY + h / 2, Math.abs(w / 2), Math.abs(h / 2), 0, 0, Math.PI * 2);
                        ctx.stroke();
                    }
                }
            };

            canvas.onmouseup = () => {
                if (drawing && tool === 'pen') ctx.closePath();
                drawing = false;
            };

            /* ---------------- FLOOD FILL (OTIMIZADO) ---------------- */
            function floodFill(startX, startY) {
                const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
                const data = imageData.data;
                const w = canvas.width;
                const h = canvas.height;

                const pos = (startY * w + startX) * 4;
                const targetR = data[pos], targetG = data[pos + 1], targetB = data[pos + 2], targetA = data[pos + 3];

                const fillColor = hexToRgb(color);
                if (targetR === fillColor[0] && targetG === fillColor[1] && targetB === fillColor[2]) return;

                const stack = [[startX, startY]];
                while (stack.length) {
                    const [x, y] = stack.pop();
                    const i = (y * w + x) * 4;

                    if (data[i] === targetR && data[i + 1] === targetG && data[i + 2] === targetB && data[i + 3] === targetA) {
                        data[i] = fillColor[0];
                        data[i + 1] = fillColor[1];
                        data[i + 2] = fillColor[2];
                        data[i + 3] = 255;

                        if (x > 0) stack.push([x - 1, y]);
                        if (x < w - 1) stack.push([x + 1, y]);
                        if (y > 0) stack.push([x, y - 1]);
                        if (y < h - 1) stack.push([x, y + 1]);
                    }
                }
                ctx.putImageData(imageData, 0, 0);
            }

            function hexToRgb(hex) {
                const r = parseInt(hex.slice(1, 3), 16);
                const g = parseInt(hex.slice(3, 5), 16);
                const b = parseInt(hex.slice(5, 7), 16);
                return [r, g, b];
            }
        }

        function initTetris(winId) {
            const canvas = document.getElementById(`tetris-${winId}`);
            const context = canvas.getContext('2d');
            const scoreEl = document.getElementById(`score-${winId}`);
            const linesEl = document.getElementById(`lines-${winId}`);
            const nextCanvas = document.getElementById(`next-${winId}`);
            const nextContext = nextCanvas.getContext('2d');
            nextContext.scale(20, 20);

            // Elementos para troca de Skin
            const container = document.getElementById(`container-${winId}`);
            const frame = document.getElementById(`frame-${winId}`);
            const innerBg = document.getElementById(`inner-bg-${winId}`);
            const title = document.getElementById(`title-${winId}`);
            const statsText = document.getElementById(`stats-text-${winId}`);
            const skinBtn = document.getElementById(`skin-btn-${winId}`);
            const skinMenu = document.getElementById(`skin-menu-${winId}`);

            context.scale(20, 20);


            let currentSkin = 'gameboy';

            const SKINS = {
                gameboy: {
                    bg: '#333',
                    frame: '#8b956d',
                    inner: '#9bac7b',
                    canvasBg: '#8b956d',
                    text: '#0f380f',
                    border: '#0f380f',
                    colors: [null, '#0f380f', '#0f380f', '#0f380f', '#0f380f', '#306230', '#306230', '#306230']
                },
                nes: {
                    bg: '#1a1a1a',
                    frame: '#ccc',
                    inner: '#000',
                    canvasBg: '#000',
                    text: '#fff',
                    border: '#444',
                    colors: [null, '#ff4444', '#44ff44', '#4444ff', '#ffff44', '#ff44ff', '#44ffff', '#ff8800']
                },
                gradient: {
                    bg: '#0f172a',
                    frame: '#1e293b',
                    inner: '#020617',
                    canvasBg: '#020617',
                    text: '#38bdf8',
                    border: '#334155',
                    colors: [null, '#f43f5e', '#10b981', '#3b82f6', '#f59e0b', '#8b5cf6', '#06b6d4', '#ec4899']
                },
                arcade: {
                    bg: '#000000',
                    frame: '#111',
                    inner: '#050505',
                    canvasBg: '#000',
                    text: '#00ffff',
                    border: '#00ffff',
                    colors: [null,
                        '#ff00ff',
                        '#00ffff',
                        '#ffff00',
                        '#ff0066',
                        '#00ff66',
                        '#ff8800',
                        '#ffffff'
                    ]
                },
                ice: {
                    bg: '#0a192f',
                    frame: '#112240',
                    inner: '#1e3a5f',
                    canvasBg: '#0f3057',
                    text: '#7dd3fc',
                    border: '#38bdf8',
                    colors: [null,
                        '#38bdf8',
                        '#7dd3fc',
                        '#bae6fd',
                        '#0ea5e9',
                        '#0284c7',
                        '#0369a1',
                        '#e0f2fe'
                    ]
                },
                sunset: {
                    bg: '#2b1055',
                    frame: '#3c1361',
                    inner: '#5f0f40',
                    canvasBg: '#9a031e',
                    text: '#ffba08',
                    border: '#ffba08',
                    colors: [null,
                        '#ff006e',
                        '#fb5607',
                        '#ffbe0b',
                        '#8338ec',
                        '#3a86ff',
                        '#ff5d8f',
                        '#ffd166'
                    ]
                },
                matrix: {
                    bg: '#000000',
                    frame: '#001100',
                    inner: '#001a00',
                    canvasBg: '#000',
                    text: '#00ff00',
                    border: '#00ff00',
                    colors: [null,
                        '#00ff00',
                        '#00cc00',
                        '#009900',
                        '#00ff66',
                        '#00aa44',
                        '#33ff33',
                        '#66ff66'
                    ]
                },
                mono: {
                    bg: '#111',
                    frame: '#222',
                    inner: '#1a1a1a',
                    canvasBg: '#0f0f0f',
                    text: '#cccccc',
                    border: '#444',
                    colors: [null,
                        '#444',
                        '#666',
                        '#888',
                        '#aaa',
                        '#555',
                        '#777',
                        '#999'
                    ]
                },
            };

            function applySkin(skinKey) {
                currentSkin = skinKey;
                const s = SKINS[skinKey];

                container.style.backgroundColor = s.bg;
                frame.style.backgroundColor = s.frame;
                innerBg.style.backgroundColor = s.inner;
                innerBg.style.borderColor = s.frame;
                canvas.style.backgroundColor = s.canvasBg;
                canvas.style.borderColor = s.border;
                title.style.color = s.text;
                title.style.borderColor = s.text;
                statsText.style.color = s.text;

                skinMenu.classList.add('hidden');
            }

            // Toggle Menu
            skinBtn.addEventListener('click', () => skinMenu.classList.toggle('hidden'));

            // Seleção de Skin
            frame.querySelectorAll('.skin-opt').forEach(opt => {
                opt.addEventListener('click', (e) => {
                    applySkin(e.target.dataset.skin);
                });
            });

            function createMatrix(w, h) {
                return Array.from({ length: h }, () => Array(w).fill(0));
            }

            function drawBlock(x, y, value) {
                const s = SKINS[currentSkin];
                const color = s.colors[value];

                // ========= ARCADE NEON =========
                if (currentSkin === 'arcade') {

                    const pulse = 0.7 + Math.sin(Date.now() * 0.01) * 0.3;

                    context.shadowColor = color;
                    context.shadowBlur = 20 * pulse;

                    context.fillStyle = color;
                    context.fillRect(x, y, 1, 1);

                    // brilho interno
                    context.fillStyle = 'rgba(255,255,255,0.25)';
                    context.fillRect(x + 0.15, y + 0.15, 0.7, 0.2);

                    context.shadowBlur = 0;
                }

                // ========= ICE =========
                else if (currentSkin === 'ice') {

                    const grd = context.createLinearGradient(x, y, x, y + 1);
                    grd.addColorStop(0, '#ffffff');
                    grd.addColorStop(0.3, color);
                    grd.addColorStop(1, '#0ea5e9');

                    context.fillStyle = grd;
                    context.fillRect(x, y, 1, 1);

                    context.strokeStyle = 'rgba(255,255,255,0.4)';
                    context.lineWidth = 0.05;
                    context.strokeRect(x, y, 1, 1);

                    // reflexo gelo
                    context.fillStyle = 'rgba(255,255,255,0.4)';
                    context.fillRect(x + 0.1, y + 0.1, 0.8, 0.1);
                }

                // ========= SUNSET =========
                else if (currentSkin === 'sunset') {

                    context.shadowColor = '#ff8800';
                    context.shadowBlur = 10;

                    const grd = context.createLinearGradient(x, y, x + 1, y + 1);
                    grd.addColorStop(0, color);
                    grd.addColorStop(1, '#3a0ca3');

                    context.fillStyle = grd;
                    context.fillRect(x, y, 1, 1);

                    context.fillStyle = 'rgba(255,255,255,0.15)';
                    context.fillRect(x + 0.1, y + 0.1, 0.8, 0.15);

                    context.shadowBlur = 0;
                }

                // ========= MATRIX =========
                else if (currentSkin === 'matrix') {

                    const flicker = Math.random() * 0.3 + 0.7;

                    context.shadowColor = '#00ff00';
                    context.shadowBlur = 8;

                    context.fillStyle = `rgba(0,255,0,${flicker})`;
                    context.fillRect(x, y, 1, 1);

                    context.fillStyle = 'rgba(0,0,0,0.2)';
                    context.fillRect(x, y + 0.8, 1, 0.2);

                    context.shadowBlur = 0;
                }

                // ========= MONO MODERNO =========
                else if (currentSkin === 'mono') {

                    const grd = context.createLinearGradient(x, y, x, y + 1);
                    grd.addColorStop(0, '#ffffff');
                    grd.addColorStop(0.2, color);
                    grd.addColorStop(1, '#000');

                    context.fillStyle = grd;
                    context.fillRect(x, y, 1, 1);

                    context.strokeStyle = 'rgba(255,255,255,0.2)';
                    context.lineWidth = 0.04;
                    context.strokeRect(x, y, 1, 1);
                }

                // ========= GAMEBOY =========
                else if (currentSkin === 'gameboy') {
                    context.fillStyle = color;
                    context.fillRect(x, y, 1, 1);
                    context.strokeStyle = s.canvasBg;
                    context.lineWidth = 0.08;
                    context.strokeRect(x + 0.1, y + 0.1, 0.8, 0.8);
                }

                // ========= DEFAULT (NES/GRADIENT já tratados fora) =========
                else {
                    context.fillStyle = color;
                    context.fillRect(x, y, 1, 1);
                    context.strokeStyle = 'rgba(255,255,255,0.5)';
                    context.lineWidth = 0.05;
                    context.strokeRect(x, y, 1, 1);
                }
            }

            function drawMatrix(matrix, offset) {
                matrix.forEach((row, y) => {
                    row.forEach((value, x) => {
                        if (value !== 0) {
                            drawBlock(x + offset.x, y + offset.y, value);
                        }
                    });
                });
            }

            function drawGhost() {
                const ghostPos = getGhostPosition();

                context.save();
                context.globalAlpha = 0.25; // transparência do ghost

                player.matrix.forEach((row, y) => {
                    row.forEach((value, x) => {
                        if (value !== 0) {
                            drawBlock(
                                x + ghostPos.x,
                                y + ghostPos.y,
                                value
                            );
                        }
                    });
                });

                context.restore();
            }

            function draw() {
                const s = SKINS[currentSkin];
                context.fillStyle = s.canvasBg;
                context.fillRect(0, 0, canvas.width, canvas.height);

                // Desenha grid sutil se não for Gameboy
                if (currentSkin !== 'gameboy') {
                    context.strokeStyle = 'rgba(255,255,255,0.03)';
                    context.lineWidth = 0.02;
                    for (let i = 0; i < 10; i++) {
                        context.beginPath(); context.moveTo(i, 0); context.lineTo(i, 20); context.stroke();
                    }
                }

                // Fundo animado extra
                if (currentSkin === 'arcade') {
                    context.fillStyle = 'rgba(255,0,255,0.03)';
                    context.fillRect(0, 0, canvas.width, canvas.height);
                }

                if (currentSkin === 'matrix') {
                    context.fillStyle = 'rgba(0,255,0,0.02)';
                    context.fillRect(0, 0, canvas.width, canvas.height);
                }

                drawMatrix(arena, { x: 0, y: 0 });

                // 👇 desenha ghost antes da peça real
                drawGhost();

                // 👇 desenha peça real por cima
                drawMatrix(player.matrix, player.pos);
            }

            function drawNext() {
                const s = SKINS[currentSkin];

                nextContext.fillStyle = s.canvasBg;
                nextContext.fillRect(0, 0, nextCanvas.width, nextCanvas.height);

                if (!nextPiece) return;

                const offsetX = 1;
                const offsetY = 1;

                nextPiece.forEach((row, y) => {
                    row.forEach((value, x) => {
                        if (value !== 0) {
                            drawBlockNext(x + offsetX, y + offsetY, value);
                        }
                    });
                });
            }

            function drawBlockNext(x, y, value) {
                const s = SKINS[currentSkin];
                const color = s.colors[value];

                nextContext.fillStyle = color;
                nextContext.fillRect(x, y, 1, 1);

                nextContext.strokeStyle = 'rgba(255,255,255,0.3)';
                nextContext.lineWidth = 0.05;
                nextContext.strokeRect(x, y, 1, 1);
            }

            function createPiece(type) {
                if (type === 'I') return [[0, 1, 0, 0], [0, 1, 0, 0], [0, 1, 0, 0], [0, 1, 0, 0]];
                if (type === 'L') return [[0, 0, 7], [7, 7, 7], [0, 0, 0]];
                if (type === 'J') return [[6, 0, 0], [6, 6, 6], [0, 0, 0]];
                if (type === 'O') return [[2, 2], [2, 2]];
                if (type === 'Z') return [[5, 5, 0], [0, 5, 5], [0, 0, 0]];
                if (type === 'S') return [[0, 4, 4], [4, 4, 0], [0, 0, 0]];
                if (type === 'T') return [[0, 3, 0], [3, 3, 3], [0, 0, 0]];
            }

            function collide(arena, player) {
                const [m, o] = [player.matrix, player.pos];
                for (let y = 0; y < m.length; ++y) {
                    for (let x = 0; x < m[y].length; ++x) {
                        if (m[y][x] !== 0 &&
                            (arena[y + o.y] && arena[y + o.y][x + o.x]) !== 0) {
                            return true;
                        }
                    }
                }
                return false;
            }

            function getGhostPosition() {
                const ghost = {
                    pos: { x: player.pos.x, y: player.pos.y },
                    matrix: player.matrix
                };

                while (!collide(arena, ghost)) {
                    ghost.pos.y++;
                }

                ghost.pos.y--; // volta 1 porque colidiu
                return ghost.pos;
            }

            function merge(arena, player) {
                player.matrix.forEach((row, y) => {
                    row.forEach((value, x) => {
                        if (value !== 0) {
                            arena[y + player.pos.y][x + player.pos.x] = value;
                        }
                    });
                });
            }

            function sweep() {
                let rowCount = 1;
                let linesClearedThisTurn = 0;

                outer: for (let y = arena.length - 1; y > 0; --y) {
                    for (let x = 0; x < arena[y].length; ++x) {
                        if (arena[y][x] === 0) continue outer;
                    }

                    const row = arena.splice(y, 1)[0].fill(0);
                    arena.unshift(row);
                    ++y;

                    player.score += rowCount * 10;
                    player.lines++;
                    linesClearedThisTurn++;
                    rowCount *= 2;

                    if (player.score >= 100) {
                        unlockAchievement("tetris_100");
                    }
                }

                // 🔥 TETRIS (4 linhas de uma vez)
                if (linesClearedThisTurn === 4) {
                    unlockAchievement("tetris_4_lines");
                }

                // 🔥 20 linhas totais
                if (player.lines >= 20) {
                    unlockAchievement("tetris_20_lines");
                }

                // 🔥 500 pontos
                if (player.score >= 500) {
                    unlockAchievement("tetris_500");
                }

                scoreEl.textContent = player.score;
                linesEl.textContent = player.lines;
            }

            function playerDrop() {
                player.pos.y++;

                if (collide(arena, player)) {
                    player.pos.y--;
                    merge(arena, player);

                    sweep();        // 🔥 LIMPA AS LINHAS PRIMEIRO
                    playerReset();  // 🔥 DEPOIS CRIA A NOVA PEÇA
                }

                dropCounter = 0;
            }

            function playerMove(dir) { player.pos.x += dir; if (collide(arena, player)) player.pos.x -= dir; }

            function playerReset() {
                const pieces = 'ILJOTSZ';

                if (!nextPiece) {
                    nextPiece = createPiece(pieces[pieces.length * Math.random() | 0]);
                }

                player.matrix = nextPiece;
                nextPiece = createPiece(pieces[pieces.length * Math.random() | 0]);

                player.pos.y = 0;
                player.pos.x = (arena[0].length / 2 | 0) -
                    (player.matrix[0].length / 2 | 0);

                if (collide(arena, player)) {
                    over = true;
                    gameOverlay(canvas, 'Fim de jogo', `Pontos: ${player.score}<br>Recorde: ${gameRecord('tetris', player.score)}`, 'Jogar de novo', restart);
                }
            }

            function restart() {
                gameOverlay(canvas);
                arena.forEach(row => row.fill(0));
                over = paused = false;
                dropCounter = 0;
                player.score = 0;
                player.lines = 0;
                scoreEl.textContent = 0;
                linesEl.textContent = 0;
                playerReset();
            }

            function playerRotate(dir) {
                const pos = player.pos.x;
                let offset = 1;
                rotate(player.matrix, dir);
                while (collide(arena, player)) {
                    player.pos.x += offset;
                    offset = -(offset + (offset > 0 ? 1 : -1));
                    if (offset > player.matrix[0].length) {
                        rotate(player.matrix, -dir);
                        player.pos.x = pos;
                        return;
                    }
                }

            }

            function rotate(matrix, dir) {
                for (let y = 0; y < matrix.length; ++y) {
                    for (let x = 0; x < y; ++x) {
                        [matrix[x][y], matrix[y][x]] = [matrix[y][x], matrix[x][y]];
                    }
                }
                if (dir > 0) matrix.forEach(row => row.reverse());
                else matrix.reverse();
            }

            let dropCounter = 0;
            let dropInterval = 1000;
            let lastTime = 0;

            let paused = false, over = false;
            function setPause(value) {
                paused = value;
                if (paused) gameOverlay(canvas, 'Pausado', `Recorde: ${gameRecord('tetris', player.score)}`, 'Continuar', () => setPause(false));
                else gameOverlay(canvas);
            }
            function update(time = 0) {
                if (!canvas.isConnected) return; // janela fechada
                if (paused || over || !canvas.offsetParent) { lastTime = time; requestAnimationFrame(update); return; } // minimizada
                const deltaTime = time - lastTime;
                lastTime = time;
                dropCounter += deltaTime;
                if (dropCounter > dropInterval) playerDrop();
                draw();
                drawNext();
                requestAnimationFrame(update);
            }

            let nextPiece = null;

            const arena = createMatrix(10, 20);
            const player = { pos: { x: 0, y: 0 }, matrix: null, score: 0, lines: 0 };

            document.addEventListener('keydown', function tetrisKeys(event) {
                if (!canvas.isConnected) { document.removeEventListener('keydown', tetrisKeys); return; }
                if (!canvas.offsetParent || event.target.matches('input, textarea, [contenteditable="true"]')) return;
                if (over) return;
                if (event.key === 'p' || event.key === 'P') { setPause(!paused); return; }
                if (paused) return;
                if (event.key === 'a' || event.key === 'ArrowLeft') playerMove(-1);
                else if (event.key === 'd' || event.key === 'ArrowRight') playerMove(1);
                else if (event.key === 's' || event.key === 'ArrowDown') playerDrop();
                else if (event.key === 'w' || event.key === 'ArrowUp') playerRotate(1);
                else if (event.key === 'q') playerRotate(-1);
            });

            playerReset();
            update();
        }

        // --- TIC TAC TOE ---
        function initTTT(winId) {
            tttGames[winId] = {
                board: Array(9).fill(null),
                turn: 'X',
                over: false,
                ai: true // ativa IA
            };

            document.getElementById(`ttt-msg-${winId}`).innerText =
                'Sua vez (X)';
        }

        function tttPlay(winId, idx, cell) {
            const game = tttGames[winId];
            if (!game || game.over) return;
            if (game.board[idx]) return;
            if (game.turn !== 'X') return;

            // Jogada do jogador
            game.board[idx] = 'X';
            cell.innerText = 'X';
            cell.classList.add('ttt-x');

            if (endTTT(winId)) return;

            game.turn = 'O';
            document.getElementById(`ttt-msg-${winId}`).innerText =
                'Vez do PC (O)';

            setTimeout(() => tttAI(winId), 450);
        }

        function tttCheckWinner(b) {
            const wins = [
                [0, 1, 2], [3, 4, 5], [6, 7, 8],
                [0, 3, 6], [1, 4, 7], [2, 5, 8],
                [0, 4, 8], [2, 4, 6]
            ];

            for (const [a, b1, c] of wins) {
                if (b[a] && b[a] === b[b1] && b[a] === b[c]) {
                    return b[a];
                }
            }
            return null;
        }

        function tttReset(winId) {
            const grid = document.getElementById(`ttt-grid-${winId}`);

            grid.querySelectorAll('.ttt-cell').forEach(c => {
                c.innerText = '';
                c.classList.remove('ttt-x', 'ttt-o');
            });

            initTTT(winId);
        }

        function tttAI(winId) {
            const game = tttGames[winId];
            if (!game || game.over) return;

            const available = game.board
                .map((v, i) => v === null ? i : null)
                .filter(v => v !== null);

            // 🎲 35% de chance de jogar totalmente aleatório
            const makeMistake = Math.random() < 0.3;

            let move;

            if (makeMistake) {
                move = available[Math.floor(Math.random() * available.length)];
            } else {
                move =
                    findWinningMove(game.board, 'O') ??
                    findWinningMove(game.board, 'X') ??
                    (game.board[4] === null ? 4 : null) ??
                    [0, 2, 6, 8].find(i => game.board[i] === null) ??
                    available[0];
            }

            if (move == null) return;

            game.board[move] = 'O';

            const cell = document.querySelectorAll(`#ttt-grid-${winId} .ttt-cell`)[move];
            cell.innerText = 'O';
            cell.classList.add('ttt-o');

            endTTT(winId);

            game.turn = 'X';
            document.getElementById(`ttt-msg-${winId}`).innerText =
                'Sua vez (X)';
        }

        function findWinningMove(board, player) {
            const wins = [
                [0, 1, 2], [3, 4, 5], [6, 7, 8],
                [0, 3, 6], [1, 4, 7], [2, 5, 8],
                [0, 4, 8], [2, 4, 6]
            ];

            for (const [a, b, c] of wins) {
                const line = [board[a], board[b], board[c]];
                if (line.filter(v => v === player).length === 2 &&
                    line.includes(null)) {
                    return [a, b, c][line.indexOf(null)];
                }
            }
            return null;
        }

        function endTTT(winId) {
            const game = tttGames[winId];
            const winner = tttCheckWinner(game.board);

            if (winner) {

                if (winner === 'X') {
                    unlockAchievement("ttt_win");
                }

                document.getElementById(`ttt-msg-${winId}`).innerText =
                    winner === 'X'
                        ? 'Você venceu!'
                        : 'PC venceu!';

                game.over = true;
                return true;
            }

            if (game.board.every(c => c)) {
                document.getElementById(`ttt-msg-${winId}`).innerText =
                    'Empate!';
                game.over = true;
                return true;
            }

            return false;
        }

        // Lou (Pou)
        function animateLou(winId, type) {
            unlockAchievement("lou_friend");
            const lou = document.getElementById(`lou-${winId}`);
            const room = lou.closest('.lou-room');
            if (room.classList.contains('asleep')) toggleSleep(winId); // acorda antes de interagir
            // reinicia uma animação temporária no elemento
            const play = (el, cls, ms) => {
                clearTimeout(el['t' + cls]);
                el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls);
                el['t' + cls] = setTimeout(() => el.classList.remove(cls), ms);
            };

            if (type === 'jump') {
                play(room.querySelector('.lou-actor'), 'jumping', 600);
                play(room.querySelector('.lou-ball'), 'bouncing', 600);
            }
            if (type === 'feed') {
                play(lou, 'happy', 1400);
                play(lou.querySelector('.lou-mouth'), 'chewing', 1400);
                spawnFood(lou);
            }
            if (type === 'pet') {
                play(lou, 'happy', 900);
                spawnHearts(lou);
            }
        }

        setInterval(() => {
            document.querySelectorAll('.lou-eye').forEach(eye => {
                eye.classList.add('blink');
                setTimeout(() => eye.classList.remove('blink'), 180);
            });
        }, 3500 + Math.random() * 3000);

        function spawnFood(lou) {
            for (let i = 0; i < 6; i++) { // biscoito e migalhas até a boca
                const food = document.createElement('div');
                food.className = i ? 'lou-food crumb' : 'lou-food';
                food.style.setProperty('--x', `${Math.random() * 40 - 20}px`);
                food.style.animationDelay = `${i * .12}s`;
                lou.closest('.lou-room').appendChild(food);
                setTimeout(() => food.remove(), 1600);
            }
        }

        function toggleSleep(winId) {
            const lou = document.getElementById(`lou-${winId}`);
            const asleep = lou.closest('.lou-room').classList.toggle('asleep');
            lou.classList.toggle('sleeping', asleep);
            unlockAchievement("lou_friend");
        }

        function spawnHearts(lou, amount = 3) {
            for (let i = 0; i < amount; i++) {
                const heart = document.createElement('div');
                heart.className = 'lou-heart';
                heart.textContent = '\u2665';
                heart.style.animationDelay = `${i * .1}s`;
                heart.style.left = `calc(50% + ${Math.random() * 20 - 10}px)`;

                lou.parentElement.appendChild(heart);

                setTimeout(() => heart.remove(), 1200);
            }
        }

        /**
* Inicializa o CMD (Terminal) de forma aprimorada.
* Melhorias: Histórico de comandos (setas), cores no output,
* autoscroll inteligente e suporte a comandos vazios.
*/
        function initCMD(winId) {
            setTimeout(() => {
                const input = document.getElementById(`cmd-in-${winId}`);
                const output = document.getElementById(`cmd-out-${winId}`);
                if (!input || !output) return;

                // Estado do terminal
                const history = [];
                let historyIndex = -1;
                const prompt = "C:\\Users\\Admin> ";

                // Focar no input ao clicar no terminal
                output.parentElement.onclick = () => input.focus();

                input.addEventListener('keydown', (e) => {
                    // Histórico de comandos (Seta para cima e para baixo)
                    if (e.key === 'ArrowUp') {
                        e.preventDefault();
                        if (history.length > 0 && historyIndex < history.length - 1) {
                            historyIndex++;
                            input.value = history[history.length - 1 - historyIndex];
                        }
                    } else if (e.key === 'ArrowDown') {
                        e.preventDefault();
                        if (historyIndex > 0) {
                            historyIndex--;
                            input.value = history[history.length - 1 - historyIndex];
                        } else {
                            historyIndex = -1;
                            input.value = "";
                        }
                    }

                    // Execução de comandos
                    if (e.key === 'Enter') {
                        const fullCmd = input.value;
                        const cmdClean = fullCmd.trim().toLowerCase();

                        // Adiciona ao histórico se não estiver vazio
                        if (fullCmd.trim() !== "") {
                            history.push(fullCmd);
                            historyIndex = -1;
                        }

                        // Eco do comando no output
                        output.innerHTML += `<div style="color: #fff;">${prompt}${fullCmd}</div>`;

                        let response = "";

                        // Lógica de conquistas (se existir a função global)
                        if (typeof unlockAchievement === 'function') {
                            unlockAchievement("cmd_user");
                        }

                        // Processador de comandos
                        if (cmdClean === 'help') {
                            response = "Comandos disponíveis:<br>" +
                                " - <span style='color: #0f0'>help</span>: Mostra esta lista<br>" +
                                " - <span style='color: #0f0'>date</span>: Exibe a data e hora atual<br>" +
                                " - <span style='color: #0f0'>cls</span>: Limpa a tela<br>" +
                                " - <span style='color: #0f0'>ver</span>: Versão do sistema<br>" +
                                " - <span style='color: #0f0'>echo [texto]</span>: Repete o texto digitado";
                        }
                        else if (cmdClean === 'date') {
                            response = new Date().toLocaleString('pt-BR');
                        }
                        else if (cmdClean === 'cls') {
                            output.innerHTML = "";
                            response = "";
                        }
                        else if (cmdClean === 'ver') {
                            response = "Glossows XP Professional [Versão 10.0.00]";
                        }
                        else if (cmdClean.startsWith('echo ')) {
                            response = fullCmd.substring(5);
                        }
                        else if (cmdClean === '') {
                            response = "";
                        }
                        else {
                            response = `<span style="color: #ff5555;">'${cmdClean.split(' ')[0]}' não é reconhecido como um comando interno ou externo, um programa operável ou um arquivo em lotes.</span>`;
                        }

                        // Exibe a resposta
                        if (response) {
                            output.innerHTML += `<div>${response}</div><br>`;
                        } else if (cmdClean !== 'cls') {
                            output.innerHTML += `<br>`;
                        }

                        // Limpa e rola para o fim
                        input.value = '';
                        const container = output.parentElement;
                        container.scrollTop = container.scrollHeight;
                    }
                });
            }, 100);
        }

        /**
* Inicializa o jogo Snake de forma otimizada.
* Melhorias: Gerenciamento de eventos robusto, prevenção de bug de direção rápida,
* limpeza de intervalos antigos e uso de IDs únicos.
*/
        // --- Recorde e tela de pausa/fim para os jogos ---
function gameRecord(game, score) {
    let best = 0;
    try { best = Number(localStorage.getItem('glossows_hi_' + game)) || 0; } catch {}
    if (score > best) {
        best = score;
        try { localStorage.setItem('glossows_hi_' + game, best); } catch {}
    }
    return best;
}
function gameOverlay(canvas, title, text, label, onClick) {
    const box = canvas.parentElement;
    box.querySelector(':scope > .game-overlay')?.remove();
    if (!title) return;
    if (getComputedStyle(box).position === 'static') box.style.position = 'relative';
    const el = document.createElement('div');
    el.className = 'game-overlay';
    el.style.cssText = `left:${canvas.offsetLeft}px;top:${canvas.offsetTop}px;width:${canvas.offsetWidth}px;height:${canvas.offsetHeight}px`;
    el.innerHTML = `<strong>${title}</strong><span>${text}</span><button type="button">${label}</button>`;
    el.querySelector('button').onclick = onClick;
    box.appendChild(el);
}

        function initSnake(winId) {
            // Aguarda um ciclo para garantir que o DOM está pronto
            setTimeout(() => {
                const canvas = document.getElementById(`snake-${winId}`);
                if (!canvas) return;

                const ctx = canvas.getContext('2d');
    let paused = false;
    gameOverlay(canvas); // remove a tela da partida anterior
    if (canvas._keys) document.removeEventListener('keydown', canvas._keys);
                const box = 20;

                // Estado inicial
                let snake = [{ x: 5 * box, y: 5 * box }];
                let score = 0;
                let d = null;
                let nextD = null; // Buffer para evitar giro de 180 graus rápido demais
                let gameOver = false;
                let gameLoop = null;

                // Gera comida garantindo que não nasça em cima da cobra
                function generateFood() {
                    let newFood;
                    while (true) {
                        newFood = {
                            x: Math.floor(Math.random() * (canvas.width / box)) * box,
                            y: Math.floor(Math.random() * (canvas.height / box)) * box
                        };
                        // Verifica se a comida nasceu dentro da cobra
                        const collision = snake.some(seg => seg.x === newFood.x && seg.y === newFood.y);
                        if (!collision) break;
                    }
                    return newFood;
                }

                let food = generateFood();

                // Gerenciador de teclas
                const handleKeyDown = (event) => {
                    const keys = { 37: "LEFT", 38: "UP", 39: "RIGHT", 40: "DOWN" };
                    const key = event.keyCode;
        if (!canvas.isConnected) { document.removeEventListener('keydown', handleKeyDown); return; }
        if (!canvas.offsetParent || event.target.matches('input, textarea, [contenteditable="true"]')) return;
        if (event.key === 'p' || event.key === 'P') { setPause(!paused); return; }
        if (paused) return;

                    if (keys[key]) {
                        event.preventDefault();
                        const requestedDir = keys[key];

                        // Impede virar 180 graus (ex: ir para esquerda enquanto move para direita)
                        if (requestedDir === "LEFT" && d !== "RIGHT") nextD = "LEFT";
                        else if (requestedDir === "UP" && d !== "DOWN") nextD = "UP";
                        else if (requestedDir === "RIGHT" && d !== "LEFT") nextD = "RIGHT";
                        else if (requestedDir === "DOWN" && d !== "UP") nextD = "DOWN";
                    }
                };

                // Adiciona o listener e retorna uma função de limpeza
                canvas._keys = handleKeyDown;
    document.addEventListener("keydown", handleKeyDown);

    function setPause(value) {
        paused = value;
        if (paused) gameOverlay(canvas, 'Pausado', `Recorde: ${gameRecord('snake', score)}`, 'Continuar', () => setPause(false));
        else gameOverlay(canvas);
    }

                function draw() {
                    if (gameOver || paused || !canvas.offsetParent) return;

                    // Atualiza direção com o buffer de input
                    if (nextD) d = nextD;

                    // --- Fundo com grade sutil ---
                    ctx.clearRect(0, 0, canvas.width, canvas.height);
                    ctx.fillStyle = "#0b3f3d"; // teal profundo
                    ctx.fillRect(0, 0, canvas.width, canvas.height);

                    const cols = canvas.width / box;
                    const rows = canvas.height / box;
                    ctx.strokeStyle = "rgba(255,255,255,0.03)";
                    ctx.lineWidth = 0.5;
                    for (let c = 0; c <= cols; c++) {
                        ctx.beginPath();
                        ctx.moveTo(c * box, 0);
                        ctx.lineTo(c * box, canvas.height);
                        ctx.stroke();
                    }
                    for (let r = 0; r <= rows; r++) {
                        ctx.beginPath();
                        ctx.moveTo(0, r * box);
                        ctx.lineTo(canvas.width, r * box);
                        ctx.stroke();
                    }

                    // --- Comida com pulso animado ---
                    const pulse = 0.5 + 0.5 * Math.sin(Date.now() / 200); // 0..1
                    const foodRadius = (box / 2.5) + pulse * 2;
                    const cx = food.x + box / 2;
                    const cy = food.y + box / 2;

                    // Halo externo
                    ctx.beginPath();
                    ctx.arc(cx, cy, foodRadius + 4, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(255, 50, 50, ${0.08 + pulse * 0.12})`;
                    ctx.fill();

                    // Sombra
                    ctx.shadowBlur = 18;
                    ctx.shadowColor = "#ff3333";

                    // Gradiente radial da comida
                    const foodGrad = ctx.createRadialGradient(cx - 3, cy - 3, 1, cx, cy, foodRadius);
                    foodGrad.addColorStop(0, "#ffcccc");
                    foodGrad.addColorStop(0.5, "#ff3333");
                    foodGrad.addColorStop(1, "#7a0000");
                    ctx.beginPath();
                    ctx.arc(cx, cy, foodRadius, 0, Math.PI * 2);
                    ctx.fillStyle = foodGrad;
                    ctx.fill();

                    // Brilho especular
                    ctx.shadowBlur = 0;
                    ctx.beginPath();
                    ctx.arc(cx - foodRadius * 0.3, cy - foodRadius * 0.3, foodRadius * 0.25, 0, Math.PI * 2);
                    ctx.fillStyle = "rgba(255,255,255,0.35)";
                    ctx.fill();

                    // --- Cobra ---
                    const len = snake.length;
                    snake.forEach((seg, i) => {
                        const isHead = i === 0;
                        const t = i / Math.max(len - 1, 1); // 0 (cabeça) → 1 (cauda)

                        // Tamanho levemente decrescente em direção à cauda
                        const shrink = isHead ? 0 : Math.min(i * 0.3, 2);
                        const x = seg.x + 1 + shrink / 2;
                        const y = seg.y + 1 + shrink / 2;
                        const size = box - 2 - shrink;

                        // Gradiente: cabeça mais clara, cauda mais escura
                        const topColor = isHead ? "#c8ffc8" : `hsl(120, 80%, ${60 - t * 25}%)`;
                        const botColor = isHead ? "#2db82d" : `hsl(120, 70%, ${30 - t * 10}%)`;

                        const grad = ctx.createLinearGradient(seg.x, seg.y, seg.x, seg.y + box);
                        grad.addColorStop(0, topColor);
                        grad.addColorStop(1, botColor);

                        // Brilho suave na cabeça
                        if (isHead) {
                            ctx.shadowBlur = 12;
                            ctx.shadowColor = "#66ff66";
                        } else {
                            ctx.shadowBlur = 0;
                        }

                        ctx.fillStyle = grad;
                        ctx.beginPath();
                        const r = isHead ? 8 : 4;
                        if (ctx.roundRect) {
                            ctx.roundRect(x, y, size, size, r);
                        } else {
                            ctx.fillRect(x, y, size, size);
                        }
                        ctx.fill();

                        // Brilho no topo do segmento
                        const shineGrad = ctx.createLinearGradient(x, y, x, y + size * 0.5);
                        shineGrad.addColorStop(0, "rgba(255,255,255,0.18)");
                        shineGrad.addColorStop(1, "rgba(255,255,255,0)");
                        ctx.fillStyle = shineGrad;
                        ctx.beginPath();
                        if (ctx.roundRect) {
                            ctx.roundRect(x, y, size, size * 0.5, [r, r, 0, 0]);
                        } else {
                            ctx.fillRect(x, y, size, size * 0.5);
                        }
                        ctx.fill();

                        ctx.shadowBlur = 0;

                        // --- Olhos na cabeça, posicionados pela direção ---
                        if (isHead && d) {
                            const eyeOffset = 4;
                            const eyeSize = 3.5;
                            const pupilSize = 2;

                            let eye1, eye2;
                            if (d === "RIGHT") { eye1 = { x: seg.x + box - eyeOffset - eyeSize, y: seg.y + eyeOffset }; eye2 = { x: seg.x + box - eyeOffset - eyeSize, y: seg.y + box - eyeOffset - eyeSize }; }
                            else if (d === "LEFT") { eye1 = { x: seg.x + eyeOffset, y: seg.y + eyeOffset }; eye2 = { x: seg.x + eyeOffset, y: seg.y + box - eyeOffset - eyeSize }; }
                            else if (d === "UP") { eye1 = { x: seg.x + eyeOffset, y: seg.y + eyeOffset }; eye2 = { x: seg.x + box - eyeOffset - eyeSize, y: seg.y + eyeOffset }; }
                            else { eye1 = { x: seg.x + eyeOffset, y: seg.y + box - eyeOffset - eyeSize }; eye2 = { x: seg.x + box - eyeOffset - eyeSize, y: seg.y + box - eyeOffset - eyeSize }; }

                            [eye1, eye2].forEach(eye => {
                                // Branco do olho
                                ctx.fillStyle = "white";
                                ctx.beginPath();
                                ctx.arc(eye.x + eyeSize / 2, eye.y + eyeSize / 2, eyeSize / 2, 0, Math.PI * 2);
                                ctx.fill();
                                // Pupila
                                ctx.fillStyle = "#111";
                                ctx.beginPath();
                                ctx.arc(eye.x + eyeSize / 2, eye.y + eyeSize / 2, pupilSize / 2, 0, Math.PI * 2);
                                ctx.fill();
                            });
                        }
                    });

                    ctx.fillStyle = 'rgba(255,255,255,0.75)';
        ctx.font = '10px Arial';
        ctx.textAlign = 'left';
        ctx.fillText(`${score}  |  Recorde: ${gameRecord('snake', score)}`, 6, 12);

        // --- Lógica de movimento ---
                    if (!d) return;

                    let headX = snake[0].x;
                    let headY = snake[0].y;
                    if (d === "LEFT") headX -= box;
                    if (d === "UP") headY -= box;
                    if (d === "RIGHT") headX += box;
                    if (d === "DOWN") headY += box;

                    // Colisão com parede
                    if (headX < 0 || headY < 0 || headX >= canvas.width || headY >= canvas.height) return;

                    // Colisão com corpo
                    if (snake.some((seg, i) => i !== 0 && seg.x === headX && seg.y === headY)) {
                        endGame();
                        return;
                    }

                    // Comer
                    if (headX === food.x && headY === food.y) {
                        score++;
                        if (typeof unlockAchievement === "function" && score === 10) unlockAchievement("snake_10");
                        food = generateFood();
                    } else {
                        snake.pop();
                    }

                    snake.unshift({ x: headX, y: headY });
                }

                function endGame() {
                    gameOver = true;
                    clearInterval(gameLoop);
                    document.removeEventListener("keydown", handleKeyDown);

                    gameOverlay(canvas, 'Fim de jogo', `Pontos: ${score}<br>Recorde: ${gameRecord('snake', score)}`, 'Jogar de novo', () => initSnake(winId));
    }

    // Limpeza de instâncias anteriores se houver
                if (window[`snakeInterval_${winId}`]) {
                    clearInterval(window[`snakeInterval_${winId}`]);
                }

                // Inicia o loop
                gameLoop = setInterval(draw, 120); // 120ms é um equilíbrio melhor de velocidade
                window[`snakeInterval_${winId}`] = gameLoop;

            }, 100);
        }

        const minesGames = {};

        function initMines(winId) {
            const size = 8;
            const bombsCount = 10;
            const total = size * size;

            const bombs = new Set();
            while (bombs.size < bombsCount)
                bombs.add(Math.floor(Math.random() * total));

            minesGames[winId] = {
                bombs,
                revealed: new Set(),
                flags: new Set(),
                start: Date.now(),
                timer: setInterval(() => updateHUD(winId), 1000)
            };

            document.querySelectorAll(`#mines-${winId} button`)
                .forEach(b => {
                    b.className = "mine-btn";
                    b.innerHTML = "";
                    b.disabled = false;
                });

            updateHUD(winId);
        }

        function updateHUD(winId) {
            const g = minesGames[winId];
            if (!g) return;

            document.getElementById(`time-${winId}`)
                .innerText = String(
                    Math.floor((Date.now() - g.start) / 1000)
                ).padStart(3, "0");

            document.getElementById(`mines-count-${winId}`)
                .innerText = String(10 - g.flags.size).padStart(3, "0");
        }

        function toggleFlag(e, winId, i, btn) {
            e.preventDefault();
            const g = minesGames[winId];
            if (g.revealed.has(i)) return;

            btn.classList.toggle("flag");
            btn.classList.contains("flag")
                ? g.flags.add(i)
                : g.flags.delete(i);

            updateHUD(winId);
            checkWin(winId);
        }

        function revealMine(winId, i, btn) {
            const g = minesGames[winId];
            if (g.revealed.has(i) || g.flags.has(i)) return;

            g.revealed.add(i);
            btn.classList.add("revealed");

            if (g.bombs.has(i)) {
                lose(winId);
                return;
            }

            const n = countAdj(i, g.bombs);
            if (n) {
                btn.textContent = n;
                btn.style.color = [
                    "", "#1e40af", "#15803d", "#b91c1c",
                    "#1e3a8a", "#7c2d12", "#0f172a", "#000"
                ][n];
            } else expand(winId, i);

            checkWin(winId);
        }

        function countAdj(i, bombs) {
            const x = i % 8, y = (i / 8) | 0;
            let c = 0;
            for (let dx = -1; dx <= 1; dx++)
                for (let dy = -1; dy <= 1; dy++) {
                    if (!dx && !dy) continue;
                    const nx = x + dx, ny = y + dy;
                    if (nx >= 0 && nx < 8 && ny >= 0 && ny < 8)
                        if (bombs.has(ny * 8 + nx)) c++;
                }
            return c;
        }

        function expand(winId, i) {
            const x = i % 8, y = (i / 8) | 0;
            for (let dx = -1; dx <= 1; dx++)
                for (let dy = -1; dy <= 1; dy++) {
                    const nx = x + dx, ny = y + dy;
                    if (nx >= 0 && nx < 8 && ny >= 0 && ny < 8) {
                        const ni = ny * 8 + nx;
                        const btn = document.querySelector(
                            `#mines-${winId} button[data-index="${ni}"]`);
                        if (btn) revealMine(winId, ni, btn);
                    }
                }
        }

function showGameMessage(winId, type, text) {
    const board = document.querySelector(`#mines-${winId}`);
    if (!board) return;

    const existing = board.querySelector(".mines-message");
    if (existing) existing.remove();

    const msg = document.createElement("div");
    msg.className = `mines-message mines-message--${type}`;
    msg.textContent = text;

    Object.assign(msg.style, {
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%) scale(0.8)",
        padding: "14px 28px",
        borderRadius: "8px",
        fontWeight: "700",
        fontSize: "1.2rem",
        letterSpacing: "0.03em",
        zIndex: "10",
        pointerEvents: "none",
        opacity: "0",
        transition: "opacity 0.2s ease, transform 0.2s ease",
        background: type === "lose" ? "#c0392b" : "#27ae60",
        color: "#fff",
        boxShadow: "0 4px 20px rgba(0,0,0,0.35)",
    });

    // Garante que o container tenha position relativa
    if (getComputedStyle(board).position === "static") {
        board.style.position = "relative";
    }

    board.appendChild(msg);

    // Força reflow antes de animar
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            msg.style.opacity = "1";
            msg.style.transform = "translate(-50%, -50%) scale(1)";
        });
        setTimeout(() => {
            msg.style.opacity = "0";
            msg.style.transform = "translate(-50%, -50%) scale(0.8)";
            setTimeout(() => msg.remove(), 200);
        }, 2500);
    });
}

function lose(winId) {
    clearInterval(minesGames[winId].timer);
    minesGames[winId].bombs.forEach(i => {
        const b = document.querySelector(
            `#mines-${winId} button[data-index="${i}"]`);
        if (b) b.classList.add("mine");
    });
    showGameMessage(winId, "lose", "Game Over");
}

function checkWin(winId) {
    const g = minesGames[winId];
    if (g.revealed.size === 64 - g.bombs.size) {
        clearInterval(g.timer);
        showGameMessage(winId, "win", "Vitoria!");
        unlockAchievement("mines_win");
    }
}

        function musicPlay(winId) {
            const audio = document.getElementById(`audio-${winId}`);
            const playBtn = document.getElementById(`play-${winId}`);

            if (audio.paused) {
                audio.play();
                playBtn.classList.remove("paused");
                playBtn.innerHTML = '<i class="fas fa-pause"></i>';
                unlockAchievement("music_time");
            } else {
                audio.pause();
                playBtn.classList.add("paused");
                playBtn.innerHTML = '<i class="fas fa-play"></i>';
            }

            audio.ontimeupdate = () => updateProgress(winId);
            audio.onloadedmetadata = () => updateDuration(winId);
            audio.onended = () => {
                playBtn.classList.add("paused");
                playBtn.innerHTML = '<i class="fas fa-play"></i>';
            };

            enableThumbDrag(winId);
        }

        function updateProgress(winId) {
            const audio = document.getElementById(`audio-${winId}`);
            const fill = document.getElementById(`progress-${winId}`);
            const thumb = document.getElementById(`thumb-${winId}`);
            const current = document.getElementById(`current-${winId}`);

            if (!audio.duration) return;

            const percent = (audio.currentTime / audio.duration) * 100;
            fill.style.width = percent + "%";
            thumb.style.left = percent + "%";

            current.innerText = formatTime(audio.currentTime);
        }

        function updateDuration(winId) {
            const audio = document.getElementById(`audio-${winId}`);
            const duration = document.getElementById(`duration-${winId}`);

            duration.innerText = formatTime(audio.duration);
        }

        function formatTime(seconds) {
            const m = Math.floor(seconds / 60);
            const s = Math.floor(seconds % 60).toString().padStart(2, "0");
            return `${m}:${s}`;
        }

        function seekMusic(e, winId) {
            const audio = document.getElementById(`audio-${winId}`);
            const bar = e.currentTarget;

            const rect = bar.getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            const percent = clickX / rect.width;

            audio.currentTime = percent * audio.duration;
            updateProgress(winId);
        }

        function musicBack(winId) {
            document.getElementById(`audio-${winId}`).currentTime = 0;
        }

        function musicNext(winId) {
            const audio = document.getElementById(`audio-${winId}`);
            audio.currentTime = Math.min(audio.currentTime + 10, audio.duration);
        }

        const draggingThumb = {};

        function enableThumbDrag(winId) {
            const bar = document.querySelector(`#thumb-${winId}`).parentElement;
            const thumb = document.getElementById(`thumb-${winId}`);
            const audio = document.getElementById(`audio-${winId}`);

            let dragging = false;

            thumb.addEventListener("mousedown", e => {
                dragging = true;
                e.preventDefault();
            });

            document.addEventListener("mousemove", e => {
                if (!dragging) return;

                const rect = bar.getBoundingClientRect();
                let x = e.clientX - rect.left;
                x = Math.max(0, Math.min(x, rect.width));

                const percent = x / rect.width;
                audio.currentTime = percent * audio.duration;

                updateProgress(winId);
            });

            document.addEventListener("mouseup", () => {
                dragging = false;
            });
        }

        const tracks = [
            {
                title: "Frutiger Aero Playlist",
                src: "audio/aquatic.mp3",
                cover: "img/aero.jpg"
            },
            {
                title: "Frutiger Metro Playlist",
                src: "audio/metro.mp3",
                cover: "img/dance.jpg"
            },
            {
                title: "Rafflesia Online",
                src: "audio/rafflesia.mp3",
                cover: "img/online.jpg"
            }
        ];

        let currentTrackIndex = 0;

        function updateTrack(winId) {
            const track = tracks[currentTrackIndex];
            const audio = document.getElementById(`audio-${winId}`);
            const cover = document.getElementById(`cover-${winId}`);
            const title = document.getElementById(`title-${winId}`);
            const playBtn = document.getElementById(`play-${winId}`);

            audio.src = track.src;
            cover.src = track.cover;
            title.innerText = track.title;

            audio.pause();
            audio.currentTime = 0;
            playBtn.innerHTML = '<i class="fas fa-play"></i>';
            playBtn.classList.add("paused");

            // Atualiza a barra de progresso zerada
            updateProgress(winId);

            // Espera o áudio carregar os metadados antes de atualizar a duração
            audio.onloadedmetadata = () => updateDuration(winId);
        }

        function nextTrack(winId) {
            currentTrackIndex = (currentTrackIndex + 1) % tracks.length;
            updateTrack(winId);
        }

        function prevTrack(winId) {
            currentTrackIndex = (currentTrackIndex - 1 + tracks.length) % tracks.length;
            updateTrack(winId);
        }

        // --- GLASS INTERACTION (AERO EFFECT) ---
        const glass = document.querySelector('.lock-glass');

        if (glass) {
            glass.addEventListener('mousemove', (e) => {
                const rect = glass.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const px = x / rect.width;
                const py = y / rect.height;

                // inclinação suave
                const rotateX = (py - 0.5) * -10;
                const rotateY = (px - 0.5) * 10;

                glass.style.transform =
                    `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

                // brilho acompanha o mouse
                glass.style.setProperty('--mx', `${px * 100}%`);
                glass.style.setProperty('--my', `${py * 100}%`);
            });

            glass.addEventListener('mouseenter', () => {
                glass.style.boxShadow =
                    'inset 0 1px 0 rgba(255,255,255,0.9), inset 0 -1px 0 rgba(255,255,255,0.2), 0 30px 60px rgba(0,0,0,0.7)';
            });

            glass.addEventListener('mouseleave', () => {
                glass.style.transform =
                    'perspective(600px) rotateX(0deg) rotateY(0deg)';
                glass.style.setProperty('--mx', '50%');
                glass.style.setProperty('--my', '20%');
            });
        }

        // --- LOU EYES FOLLOW MOUSE ---
        document.addEventListener('mousemove', (e) => {
            document.querySelectorAll('.lou-pet').forEach(lou => {
                if (lou.classList.contains('happy') || lou.classList.contains('sleeping')) return;

                const rect = lou.getBoundingClientRect();
                const cx = rect.left + rect.width / 2;
                const cy = rect.top + rect.height / 2;

                const dx = e.clientX - cx;
                const dy = e.clientY - cy;

                const angle = Math.atan2(dy, dx);
                const dist = Math.min(6, Math.hypot(dx, dy) / 40);

                const mx = Math.cos(angle) * dist;
                const my = Math.sin(angle) * dist;

                lou.querySelectorAll('.lou-pupil').forEach(pupil => {
                    pupil.style.transform = `translate(${mx}px, ${my}px)`;
                });

                lou.style.transform =
                    `rotateX(${(-my * 1.2)}deg) rotateY(${mx * 1.2}deg)`;
            });
        });

        function startGlossyBird(canvasId) {
            const canvas = document.getElementById(canvasId);
            const ctx = canvas.getContext('2d');

            // Estado do Jogo
            let birdY = 180;
            let velocity = 0;
            const gravity = 0.3; // Gravidade levemente reduzida para controle mais suave
            let pipes = [];
            let particles = [];
            let frame = 0;
            let score = 0;
            let gameOver = false;
            let birdAngle = 0;
            let gameStarted = false;

            // Configurações do Botão
            const btnW = 140;
            const btnH = 45;

            function reset() {
                birdY = 180;
                velocity = 0;
                birdAngle = 0;
                pipes = [];
                particles = [];
                frame = 0;
                score = 0;
                gameOver = false;
                gameStarted = true;
            }

            canvas.onclick = (e) => {
                if (typeof AudioEngine !== 'undefined') AudioEngine.resume();

                if (gameOver) {
                    const rect = canvas.getBoundingClientRect();
                    const mouseX = e.clientX - rect.left;
                    const mouseY = e.clientY - rect.top;
                    const btnX = (canvas.width / 2) - (btnW / 2);
                    const btnY = (canvas.height / 2) + 40;

                    if (mouseX >= btnX && mouseX <= btnX + btnW && mouseY >= btnY && mouseY <= btnY + btnH) {
                        reset();
                    }
                } else {
                    if (!gameStarted) gameStarted = true;
                    velocity = -5.8;
                    if (typeof AudioEngine !== 'undefined') AudioEngine.playJump();
                    // Adiciona partículas de impulso
                    createParticles(60, birdY, '#fff', 5);
                }
            };

            function createParticles(x, y, color, count) {
                for (let i = 0; i < count; i++) {
                    particles.push({
                        x, y,
                        vx: (Math.random() - 0.5) * 4,
                        vy: (Math.random() - 0.5) * 4,
                        life: 1.0,
                        color: color
                    });
                }
            }

            function updateParticles() {
                for (let i = particles.length - 1; i >= 0; i--) {
                    let p = particles[i];
                    p.x += p.vx;
                    p.y += p.vy;
                    p.life -= 0.02;
                    if (p.life <= 0) particles.splice(i, 1);
                }
            }

            function drawBackground() {
                // --- Céu Noturno ---
                const skyGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
                skyGrad.addColorStop(0, '#020814');
                skyGrad.addColorStop(0.6, '#0a1628');
                skyGrad.addColorStop(1, '#0d1f3c');
                ctx.fillStyle = skyGrad;
                ctx.fillRect(0, 0, canvas.width, canvas.height);

                // --- Estrelas (layer estática com twinkle) ---
                const stars = [
                    { x: 12, y: 8, r: 1.2, phase: 0.0 },
                    { x: 45, y: 22, r: 0.8, phase: 1.1 },
                    { x: 78, y: 5, r: 1.5, phase: 2.3 },
                    { x: 110, y: 18, r: 1.0, phase: 0.7 },
                    { x: 150, y: 10, r: 0.9, phase: 1.8 },
                    { x: 190, y: 28, r: 1.3, phase: 3.0 },
                    { x: 230, y: 6, r: 0.7, phase: 0.4 },
                    { x: 265, y: 20, r: 1.1, phase: 2.1 },
                    { x: 300, y: 12, r: 1.4, phase: 1.5 },
                    { x: 340, y: 25, r: 0.8, phase: 0.9 },
                    { x: 55, y: 40, r: 0.7, phase: 2.7 },
                    { x: 130, y: 35, r: 1.0, phase: 1.3 },
                    { x: 210, y: 42, r: 0.6, phase: 0.2 },
                    { x: 280, y: 38, r: 1.2, phase: 3.5 },
                    { x: 320, y: 15, r: 0.9, phase: 2.0 },
                ];
                stars.forEach(s => {
                    const alpha = 0.5 + 0.5 * Math.sin(Date.now() / 800 + s.phase);
                    ctx.beginPath();
                    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(255, 255, 220, ${alpha})`;
                    ctx.fill();
                });

                // --- Lua ---
                const moonX = canvas.width - 55;
                const moonY = 38;
                ctx.shadowBlur = 30;
                ctx.shadowColor = "rgba(200, 220, 255, 0.6)";
                const moonGrad = ctx.createRadialGradient(moonX - 5, moonY - 5, 2, moonX, moonY, 18);
                moonGrad.addColorStop(0, "#fffde0");
                moonGrad.addColorStop(0.6, "#d4e8ff");
                moonGrad.addColorStop(1, "#8ab0d0");
                ctx.beginPath();
                ctx.arc(moonX, moonY, 18, 0, Math.PI * 2);
                ctx.fillStyle = moonGrad;
                ctx.fill();
                // Sombra da lua (crescent feel)
                ctx.beginPath();
                ctx.arc(moonX + 6, moonY - 4, 15, 0, Math.PI * 2);
                ctx.fillStyle = "rgba(2, 8, 20, 0.45)";
                ctx.fill();
                ctx.shadowBlur = 0;

                // --- Prédios com Parallax (3 camadas) ---
                // Cada camada: { speed, color, windowColor, buildings[] }
                // buildings: { x, w, h, floors, hasAntenna }
                const buildingLayers = [
                    {
                        // Camada de fundo (mais lenta, mais escura)
                        speed: 0.08,
                        fill: '#0e1a2b',
                        stroke: '#162236',
                        windowColor: ['rgba(255,220,120,0.7)', 'rgba(120,180,255,0.5)', 'rgba(0,0,0,0)'],
                        buildings: [
                            { rx: 0, w: 55, h: 110, floors: 7 },
                            { rx: 50, w: 40, h: 80, floors: 5 },
                            { rx: 85, w: 65, h: 140, floors: 9, antenna: true },
                            { rx: 145, w: 35, h: 70, floors: 4 },
                            { rx: 175, w: 70, h: 120, floors: 8 },
                            { rx: 240, w: 45, h: 90, floors: 6, antenna: true },
                            { rx: 280, w: 60, h: 130, floors: 8 },
                            { rx: 335, w: 50, h: 100, floors: 6 },
                            { rx: 380, w: 75, h: 150, floors: 10, antenna: true },
                        ]
                    },
                    {
                        // Camada do meio
                        speed: 0.18,
                        fill: '#0a1220',
                        stroke: '#111c30',
                        windowColor: ['rgba(255,230,100,0.85)', 'rgba(100,200,255,0.6)', 'rgba(0,0,0,0)'],
                        buildings: [
                            { rx: 10, w: 45, h: 90, floors: 6 },
                            { rx: 52, w: 60, h: 120, floors: 8, antenna: true },
                            { rx: 108, w: 38, h: 70, floors: 4 },
                            { rx: 142, w: 55, h: 105, floors: 7 },
                            { rx: 194, w: 42, h: 85, floors: 5 },
                            { rx: 232, w: 68, h: 135, floors: 9, antenna: true },
                            { rx: 296, w: 50, h: 95, floors: 6 },
                            { rx: 342, w: 65, h: 125, floors: 8 },
                            { rx: 400, w: 48, h: 88, floors: 5 },
                        ]
                    },
                    {
                        // Camada da frente (mais rápida, mais escura/detalhada)
                        speed: 0.32,
                        fill: '#060d18',
                        stroke: '#0c1626',
                        windowColor: ['rgba(255,240,140,0.95)', 'rgba(180,230,255,0.7)', 'rgba(0,0,0,0)'],
                        buildings: [
                            { rx: 0, w: 42, h: 80, floors: 5 },
                            { rx: 38, w: 58, h: 115, floors: 7, antenna: true },
                            { rx: 92, w: 35, h: 65, floors: 4 },
                            { rx: 124, w: 70, h: 140, floors: 9 },
                            { rx: 190, w: 40, h: 78, floors: 5 },
                            { rx: 226, w: 55, h: 108, floors: 7, antenna: true },
                            { rx: 278, w: 48, h: 95, floors: 6 },
                            { rx: 322, w: 62, h: 125, floors: 8 },
                            { rx: 380, w: 45, h: 85, floors: 5, antenna: true },
                        ]
                    }
                ];

                const groundY = canvas.height; // prédios nascem da base

                buildingLayers.forEach((layer, li) => {
                    const totalW = canvas.width + 100;
                    const offset = (frame * layer.speed) % totalW;

                    // Desenha 2x para looping seamless
                    for (let repeat = 0; repeat < 2; repeat++) {
                        layer.buildings.forEach((b, bi) => {
                            const bx = (b.rx - offset + repeat * totalW) % (totalW * 2) - 50;
                            const by = groundY - b.h;

                            // Silhueta do prédio
                            ctx.fillStyle = layer.fill;
                            ctx.strokeStyle = layer.stroke;
                            ctx.lineWidth = 0.8;
                            ctx.beginPath();
                            ctx.rect(bx, by, b.w, b.h);
                            ctx.fill();
                            ctx.stroke();

                            // Antena
                            if (b.antenna) {
                                ctx.strokeStyle = layer.stroke;
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                ctx.moveTo(bx + b.w / 2, by);
                                ctx.lineTo(bx + b.w / 2, by - 14);
                                ctx.stroke();
                                // Luz piscando no topo
                                const blinkAlpha = 0.5 + 0.5 * Math.sin(Date.now() / 600 + bi * 1.3);
                                ctx.beginPath();
                                ctx.arc(bx + b.w / 2, by - 15, 2, 0, Math.PI * 2);
                                ctx.fillStyle = `rgba(255, 80, 80, ${blinkAlpha})`;
                                ctx.fill();
                            }

                            // Janelas
                            const winW = 5;
                            const winH = 6;
                            const colGap = 9;
                            const rowGap = 11;
                            const padX = 6;
                            const padY = 8;
                            const cols = Math.floor((b.w - padX * 2) / colGap);
                            const rows = b.floors;

                            for (let row = 0; row < rows; row++) {
                                for (let col = 0; col < cols; col++) {
                                    const wx = bx + padX + col * colGap;
                                    const wy = by + padY + row * rowGap;

                                    // Seed determinística por janela para manter padrão estável
                                    const seed = (li * 1000 + bi * 100 + row * 10 + col);
                                    const rand = ((seed * 9301 + 49297) % 233280) / 233280;

                                    let color;
                                    if (rand < 0.45) color = layer.windowColor[0];       // acesa (amarelo)
                                    else if (rand < 0.55) color = layer.windowColor[1];   // acesa (azul/branco)
                                    else color = layer.windowColor[2];                     // apagada

                                    if (color === 'rgba(0,0,0,0)') continue;

                                    ctx.fillStyle = color;
                                    ctx.fillRect(wx, wy, winW, winH);

                                    // Mini reflexo no canto superior da janela
                                    ctx.fillStyle = "rgba(255,255,255,0.2)";
                                    ctx.fillRect(wx, wy, 2, 2);
                                }
                            }
                        });
                    }
                });

                // --- Neblina de chão (une prédios com o grid do jogo) ---
                const fogGrad = ctx.createLinearGradient(0, canvas.height - 40, 0, canvas.height);
                fogGrad.addColorStop(0, 'rgba(6, 13, 24, 0)');
                fogGrad.addColorStop(1, 'rgba(6, 13, 24, 0.85)');
                ctx.fillStyle = fogGrad;
                ctx.fillRect(0, canvas.height - 40, canvas.width, 40);
            }

            function drawBird() {
                ctx.save();
                ctx.translate(60, birdY);

                // Rotação suave baseada na física
                birdAngle = Math.min(Math.PI / 3, Math.max(-Math.PI / 6, velocity * 0.12));
                ctx.rotate(birdAngle);

                // Brilho Externo (Glow)
                ctx.shadowBlur = 15;
                ctx.shadowColor = 'rgba(255, 215, 0, 0.4)';

                // Corpo Principal (Skeuomorfismo)
                const bodyGrad = ctx.createRadialGradient(-3, -3, 2, 0, 0, 13);
                bodyGrad.addColorStop(0, '#ffffff'); // Reflexo especular
                bodyGrad.addColorStop(0.3, '#ffd84a');
                bodyGrad.addColorStop(1, '#b38600');

                ctx.fillStyle = bodyGrad;
                ctx.beginPath();
                ctx.ellipse(0, 0, 14, 11, 0, 0, Math.PI * 2);
                ctx.fill();

                // Asa com animação de bater
                const wingFlap = Math.sin(frame * 0.3) * 3;
                ctx.fillStyle = '#e6ac00';
                ctx.beginPath();
                ctx.ellipse(-4, 2 + wingFlap / 2, 7, 5 + wingFlap, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.strokeStyle = 'rgba(255,255,255,0.3)';
                ctx.stroke();

                // Olho e Bico
                ctx.fillStyle = '#000';
                ctx.beginPath(); ctx.arc(5, -3, 2.5, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = '#fff';
                ctx.beginPath(); ctx.arc(6, -4, 1, 0, Math.PI * 2); ctx.fill();

                ctx.fillStyle = '#ff7700';
                ctx.beginPath();
                ctx.moveTo(12, -2); ctx.lineTo(20, 0); ctx.lineTo(12, 4);
                ctx.fill();

                ctx.restore();
            }

            function drawPipe(x, y, w, h, isTop) {
                // Corpo do Cano
                const pipeGrad = ctx.createLinearGradient(x, 0, x + w, 0);
                pipeGrad.addColorStop(0, '#134e5e');
                pipeGrad.addColorStop(0.3, '#71b280');
                pipeGrad.addColorStop(0.5, '#a8e6cf'); // Glossy highlight
                pipeGrad.addColorStop(0.7, '#71b280');
                pipeGrad.addColorStop(1, '#082010');

                ctx.fillStyle = pipeGrad;
                ctx.fillRect(x, y, w, h);

                // Bordas e Brilho de Vidro
                ctx.strokeStyle = 'rgba(255,255,255,0.2)';
                ctx.lineWidth = 1;
                ctx.strokeRect(x, y, w, h);

                // Boca do Cano
                const capH = 20;
                const capX = x - 4;
                const capY = isTop ? y + h - capH : y;
                ctx.fillStyle = pipeGrad;
                ctx.fillRect(capX, capY, w + 8, capH);
                ctx.strokeRect(capX, capY, w + 8, capH);
            }

            function update() {
                if (!gameStarted) return;

                if (!gameOver) {
                    velocity += gravity;
                    birdY += velocity;
                    frame++;

                    // Gerar canos
                    if (frame % 90 === 0) {
                        const gap = 130;
                        const top = Math.random() * (canvas.height - gap - 80) + 40;
                        pipes.push({ x: canvas.width, top, scored: false });
                    }

                    // Mover canos e checar colisão
                    pipes.forEach(p => {
                        p.x -= 2.5;
                        if (!p.scored && p.x < 60) {
                            score++;
                            p.scored = true;

                            if (typeof AudioEngine !== 'undefined') AudioEngine.playPoint();

                            // 🏆 CONQUISTAS GLOSSY BIRD
                            if (score === 10) {
                                unlockAchievement("glossy_10");
                            }

                            if (score === 30) {
                                unlockAchievement("glossy_30");
                            }
                        }

                        // Hitbox circular simplificada
                        if (60 + 10 > p.x && 60 - 10 < p.x + 42) {
                            if (birdY - 8 < p.top || birdY + 8 > p.top + 130) {
                                triggerGameOver();
                            }
                        }
                    });

                    if (birdY > canvas.height || birdY < 0) triggerGameOver();
                    pipes = pipes.filter(p => p.x > -60);
                } else {
                    // Se morreu, cai girando
                    if (birdY < canvas.height - 15) {
                        velocity += gravity;
                        birdY += velocity;
                    }
                }
                updateParticles();
            }

            function triggerGameOver() {
                if (!gameOver) {
                    gameOver = true;

                    // 🏆 CONQUISTAS SECRETAS
                    if (score === 9) {
                        unlockAchievement("glossy_almost");
                    }

                    if (score === 0) {
                        unlockAchievement("glossy_zero");
                    }

                    createParticles(60, birdY, '#ffcc00', 15);

                    if (typeof AudioEngine !== 'undefined') {
                        AudioEngine.playHit();
                    }
                }
            }

            function drawHUD() {
                const cx = canvas.width / 2;

                // ── Placar flutuante com badge skeuomórfico ──────────────────────
                const scoreW = 110, scoreH = 52, scoreX = cx - scoreW / 2, scoreY = 18;

                // Sombra projetada
                ctx.shadowColor = 'rgba(0,0,0,0.45)';
                ctx.shadowBlur = 18;
                ctx.shadowOffsetY = 6;

                // Corpo da badge — gradiente metálico escuro
                const badgeGrad = ctx.createLinearGradient(scoreX, scoreY, scoreX, scoreY + scoreH);
                badgeGrad.addColorStop(0, '#2a2a3e');
                badgeGrad.addColorStop(0.45, '#1a1a2e');
                badgeGrad.addColorStop(1, '#0d0d1a');
                ctx.fillStyle = badgeGrad;
                ctx.beginPath();
                ctx.roundRect(scoreX, scoreY, scoreW, scoreH, 14);
                ctx.fill();

                ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;

                // Borda brilhante (stroke)
                const borderGrad = ctx.createLinearGradient(scoreX, scoreY, scoreX, scoreY + scoreH);
                borderGrad.addColorStop(0, 'rgba(255,255,255,0.35)');
                borderGrad.addColorStop(0.5, 'rgba(255,255,255,0.08)');
                borderGrad.addColorStop(1, 'rgba(255,255,255,0.18)');
                ctx.strokeStyle = borderGrad;
                ctx.lineWidth = 1.2;
                ctx.beginPath();
                ctx.roundRect(scoreX + 0.6, scoreY + 0.6, scoreW - 1.2, scoreH - 1.2, 14);
                ctx.stroke();

                // Reflexo glossy superior
                const glossGrad = ctx.createLinearGradient(scoreX, scoreY + 2, scoreX, scoreY + scoreH * 0.52);
                glossGrad.addColorStop(0, 'rgba(255,255,255,0.18)');
                glossGrad.addColorStop(1, 'rgba(255,255,255,0.0)');
                ctx.fillStyle = glossGrad;
                ctx.beginPath();
                ctx.roundRect(scoreX + 2, scoreY + 2, scoreW - 4, scoreH * 0.5, [12, 12, 0, 0]);
                ctx.fill();

                // Texto do score
                ctx.textAlign = 'center';
                ctx.shadowColor = 'rgba(80,180,255,0.7)';
                ctx.shadowBlur = 10;
                ctx.fillStyle = '#e8f4ff';
                ctx.font = 'bold 26px "SF Pro Display", "Helvetica Neue", sans-serif';
                ctx.fillText(score, cx, scoreY + 35);
                ctx.shadowBlur = 0;


                // ── Tela de Game Over ────────────────────────────────────────────
                if (!gameOver) return;

                // Overlay com blur visual
                ctx.fillStyle = 'rgba(5,5,18,0.72)';
                ctx.fillRect(0, 0, canvas.width, canvas.height);

                const cy = canvas.height / 2;
                const panW = 230, panH = 190, panX = cx - panW / 2, panY = cy - panH / 2;

                // ── Painel principal ─────────────────────────────────────────────
                // Sombra suave
                ctx.shadowColor = 'rgba(0,0,0,0.7)';
                ctx.shadowBlur = 40;
                ctx.shadowOffsetY = 12;

                const panGrad = ctx.createLinearGradient(panX, panY, panX, panY + panH);
                panGrad.addColorStop(0, '#1e2235');
                panGrad.addColorStop(0.5, '#151828');
                panGrad.addColorStop(1, '#0e111e');
                ctx.fillStyle = panGrad;
                ctx.beginPath();
                ctx.roundRect(panX, panY, panW, panH, 22);
                ctx.fill();

                ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;

                // Borda metálica
                const panBorder = ctx.createLinearGradient(panX, panY, panX, panY + panH);
                panBorder.addColorStop(0, 'rgba(255,255,255,0.3)');
                panBorder.addColorStop(0.4, 'rgba(255,255,255,0.07)');
                panBorder.addColorStop(1, 'rgba(255,255,255,0.15)');
                ctx.strokeStyle = panBorder;
                ctx.lineWidth = 1.5;
                ctx.beginPath();
                ctx.roundRect(panX + 0.75, panY + 0.75, panW - 1.5, panH - 1.5, 22);
                ctx.stroke();

                // Reflexo glossy superior do painel
                const panGloss = ctx.createLinearGradient(panX, panY + 3, panX, panY + panH * 0.46);
                panGloss.addColorStop(0, 'rgba(255,255,255,0.13)');
                panGloss.addColorStop(1, 'rgba(255,255,255,0.0)');
                ctx.fillStyle = panGloss;
                ctx.beginPath();
                ctx.roundRect(panX + 3, panY + 3, panW - 6, panH * 0.44, [20, 20, 0, 0]);
                ctx.fill();

                // ── Título "FIM DE JOGO" ──────────────────────────────────────────
                // Linha decorativa com gradiente acima do título
                const lineGrad = ctx.createLinearGradient(cx - 60, 0, cx + 60, 0);
                lineGrad.addColorStop(0, 'rgba(80,180,255,0)');
                lineGrad.addColorStop(0.5, 'rgba(80,180,255,0.7)');
                lineGrad.addColorStop(1, 'rgba(80,180,255,0)');
                ctx.strokeStyle = lineGrad;
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(cx - 60, panY + 44);
                ctx.lineTo(cx + 60, panY + 44);
                ctx.stroke();

                ctx.shadowColor = 'rgba(80,180,255,0.5)';
                ctx.shadowBlur = 8;
                ctx.fillStyle = '#a8c8f0';
                ctx.font = 'bold 13px "SF Pro Display", "Helvetica Neue", sans-serif';
                ctx.letterSpacing = '0.15em';
                ctx.fillText('FIM  DE  JOGO', cx, panY + 38);
                ctx.shadowBlur = 0;

                // ── Pontuação ─────────────────────────────────────────────────────
                // Label pequeno
                ctx.fillStyle = 'rgba(160,180,210,0.65)';
                ctx.font = '11px "SF Pro Display", "Helvetica Neue", sans-serif';
                ctx.fillText('PONTUAÇÃO', cx, panY + 72);

                // Número grande com brilho
                ctx.shadowColor = 'rgba(255,255,255,0.5)';
                ctx.shadowBlur = 14;
                ctx.fillStyle = '#ffffff';
                ctx.font = 'bold 44px "SF Pro Display", "Helvetica Neue", sans-serif';
                ctx.fillText(score, cx, panY + 118);
                ctx.shadowBlur = 0;

                // ── Botão REINICIAR ───────────────────────────────────────────────
                const bx = cx - btnW / 2, by = panY + panH - btnH - 18;

                // Sombra do botão
                ctx.shadowColor = 'rgba(0,120,255,0.5)';
                ctx.shadowBlur = 16;
                ctx.shadowOffsetY = 4;

                // Corpo do botão — azul profundo skeuomórfico
                const btnBase = ctx.createLinearGradient(bx, by, bx, by + btnH);
                btnBase.addColorStop(0, '#4aa8ff');
                btnBase.addColorStop(0.48, '#1a6fd4');
                btnBase.addColorStop(0.52, '#155fbb');
                btnBase.addColorStop(1, '#0d3f8a');
                ctx.fillStyle = btnBase;
                ctx.beginPath();
                ctx.roundRect(bx, by, btnW, btnH, 12);
                ctx.fill();

                ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;

                // Borda do botão
                const btnBorder = ctx.createLinearGradient(bx, by, bx, by + btnH);
                btnBorder.addColorStop(0, 'rgba(255,255,255,0.5)');
                btnBorder.addColorStop(1, 'rgba(0,0,0,0.3)');
                ctx.strokeStyle = btnBorder;
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.roundRect(bx + 0.5, by + 0.5, btnW - 1, btnH - 1, 12);
                ctx.stroke();

                // Reflexo glossy do botão
                const btnGloss = ctx.createLinearGradient(bx, by + 1, bx, by + btnH * 0.52);
                btnGloss.addColorStop(0, 'rgba(255,255,255,0.32)');
                btnGloss.addColorStop(1, 'rgba(255,255,255,0.0)');
                ctx.fillStyle = btnGloss;
                ctx.beginPath();
                ctx.roundRect(bx + 2, by + 2, btnW - 4, btnH * 0.5, [10, 10, 0, 0]);
                ctx.fill();

                // Texto do botão com sombra interna simulada
                ctx.shadowColor = 'rgba(0,0,60,0.6)';
                ctx.shadowBlur = 3;
                ctx.shadowOffsetY = 1;
                ctx.fillStyle = '#ffffff';
                ctx.font = 'bold 15px "SF Pro Display", "Helvetica Neue", sans-serif';
                ctx.fillText('REINICIAR', cx, by + btnH * 0.64);
                ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
            }

            function loop() {
                drawBackground();
                update();

                // Desenhar Partículas
                particles.forEach(p => {
                    ctx.globalAlpha = p.life;
                    ctx.fillStyle = p.color;
                    ctx.fillRect(p.x, p.y, 3, 3);
                });
                ctx.globalAlpha = 1;

                pipes.forEach(p => {
                    drawPipe(p.x, 0, 42, p.top, true);
                    drawPipe(p.x, p.top + 130, 42, canvas.height, false);
                });

                drawBird();
                drawHUD();
                requestAnimationFrame(loop);
            }

            loop();
        }

        function resetAchievements() {
            // Modal de confirmação customizado em vez de confirm() nativo
            const modal = document.createElement('div');
            modal.style.cssText = `
            position: fixed; inset: 0; z-index: 99999;
            display: flex; align-items: center; justify-content: center;
            background: rgba(5, 5, 18, 0.75);
            backdrop-filter: blur(6px);
            animation: fadeIn 0.15s ease;
        `;

            modal.innerHTML = `
            <style>
                @keyframes fadeIn  { from { opacity: 0 } to { opacity: 1 } }
                @keyframes slideUp { from { opacity: 0; transform: translateY(14px) scale(0.97) }
                                     to   { opacity: 1; transform: translateY(0)     scale(1)    } }
                #reset-modal-box {
                    background: linear-gradient(160deg, #1e2235 0%, #12151f 100%);
                    border: 1px solid rgba(255,255,255,0.12);
                    border-radius: 20px;
                    padding: 32px 28px 24px;
                    width: 300px;
                    box-shadow: 0 24px 60px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.15);
                    animation: slideUp 0.2s cubic-bezier(0.34,1.4,0.64,1);
                    text-align: center;
                    font-family: "SF Pro Display", "Helvetica Neue", sans-serif;
                }
                #reset-modal-box .modal-icon {
                    font-size: 36px; margin-bottom: 12px;
                }
                #reset-modal-box h3 {
                    color: #f0f4ff; font-size: 16px; font-weight: 700;
                    margin: 0 0 8px; letter-spacing: 0.02em;
                }
                #reset-modal-box p {
                    color: rgba(160,180,210,0.75); font-size: 13px;
                    margin: 0 0 24px; line-height: 1.5;
                }
                .modal-actions { display: flex; gap: 10px; }
                .modal-btn {
                    flex: 1; height: 40px; border: none; border-radius: 10px;
                    font-size: 14px; font-weight: 600; cursor: pointer;
                    position: relative; overflow: hidden; transition: filter 0.15s;
                }
                .modal-btn::after {
                    content: ''; position: absolute;
                    inset: 0 0 50% 0; border-radius: 10px 10px 0 0;
                    background: rgba(255,255,255,0.12); pointer-events: none;
                }
                .modal-btn:hover { filter: brightness(1.12); }
                .modal-btn:active { filter: brightness(0.92); transform: scale(0.98); }
                .btn-cancel {
                    background: linear-gradient(180deg, #2e3350 0%, #1c2038 100%);
                    border: 1px solid rgba(255,255,255,0.1);
                    color: #a0b4d0;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.3);
                }
                .btn-confirm {
                    background: linear-gradient(180deg, #e05555 0%, #9b1c1c 100%);
                    border: 1px solid rgba(255,100,100,0.3);
                    color: #fff;
                    box-shadow: 0 2px 12px rgba(180,30,30,0.5), inset 0 1px 0 rgba(255,255,255,0.2);
                    text-shadow: 0 1px 2px rgba(0,0,0,0.4);
                }
            </style>
            <div id="reset-modal-box">
                <div class="modal-icon"><i class="fas fa-triangle-exclamation"></i></div>
                <h3>Resetar Conquistas</h3>
                <p>Todo o progresso, XP e conquistas desbloqueadas serão <strong style="color:#f08080">apagados permanentemente</strong>.</p>
                <div class="modal-actions">
                    <button class="modal-btn btn-cancel"  id="modal-cancel" >Cancelar</button>
                    <button class="modal-btn btn-confirm" id="modal-confirm">Resetar</button>
                </div>
            </div>
        `;

            document.body.appendChild(modal);

            const cleanup = () => modal.remove();

            modal.querySelector('#modal-cancel').addEventListener('click', cleanup);
            modal.addEventListener('click', e => { if (e.target === modal) cleanup(); });
            document.addEventListener('keydown', function esc(e) {
                if (e.key === 'Escape') { cleanup(); document.removeEventListener('keydown', esc); }
            });

            modal.querySelector('#modal-confirm').addEventListener('click', () => {
                cleanup();
                _doResetAchievements();
            });
        }

        function _doResetAchievements() {
            unlockedAchievements.clear();
            glossowsAchievements = [];
            glossowsXP = 0;
            localStorage.removeItem(STORAGE_KEY);

            // Toast de feedback no lugar de alert()
            _showToast('Conquistas resetadas com sucesso.', 'success');

            // Atualiza Hub se estiver aberto
            const openHub = Object.keys(windowState).find(id =>
                windowState[id]?.app?.id === 'hub'
            );
            if (openHub) hubSelect(openHub, 'achievements');
        }

        function _showToast(message, type = 'info') {
            const colors = {
                success: { bg: 'linear-gradient(135deg,#1a3a2a,#0e2018)', border: 'rgba(60,200,100,0.3)', icon: '<i class="fas fa-check"></i>', glow: 'rgba(40,160,80,0.4)' },
                error: { bg: 'linear-gradient(135deg,#3a1a1a,#200e0e)', border: 'rgba(200,60,60,0.3)', icon: '<i class="fas fa-xmark"></i>', glow: 'rgba(160,40,40,0.4)' },
                info: { bg: 'linear-gradient(135deg,#1a2a3a,#0e1820)', border: 'rgba(60,120,200,0.3)', icon: '<i class="fas fa-circle-info"></i>', glow: 'rgba(40,80,160,0.4)' },
            };
            const c = colors[type] ?? colors.info;

            const toast = document.createElement('div');
            toast.style.cssText = `
            position: fixed; bottom: 28px; left: 50%; transform: translateX(-50%) translateY(12px);
            display: flex; align-items: center; gap: 10px;
            background: ${c.bg}; border: 1px solid ${c.border};
            border-radius: 12px; padding: 12px 20px;
            box-shadow: 0 8px 32px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.06), 0 0 20px ${c.glow};
            font-family: "SF Pro Display","Helvetica Neue",sans-serif;
            font-size: 14px; font-weight: 500; color: #e8f4ff;
            z-index: 99999; opacity: 0;
            transition: opacity 0.2s ease, transform 0.2s cubic-bezier(0.34,1.4,0.64,1);
            pointer-events: none; white-space: nowrap;
        `;
            toast.innerHTML = `
            <span style="font-size:16px;line-height:1">${c.icon}</span>
            <span>${message}</span>
        `;
            document.body.appendChild(toast);

            requestAnimationFrame(() => {
                toast.style.opacity = '1';
                toast.style.transform = 'translateX(-50%) translateY(0)';
            });

            setTimeout(() => {
                toast.style.opacity = '0';
                toast.style.transform = 'translateX(-50%) translateY(8px)';
                setTimeout(() => toast.remove(), 300);
            }, 2800);
        }

