/* Glossows Market: loja de apps no estilo do Android clássico */
(() => {
    const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
    const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
    const desktop = document.getElementById('desktop');
    const area = document.getElementById('windows-area');
    const $ = (el, q) => el.querySelector(q);
    // repete enquanto a janela existir
    const every = (el, ms, fn) => { const t = setInterval(() => el.isConnected ? fn() : clearInterval(t), ms); fn(); };

    /* ---------- Apps novos ---------- */
    const extra = {
        clock: ['Relógio', 'fa-clock', 'Apps', 'Relógio analógico com a data de hoje.', el => {
            const nums = Array.from({ length: 12 }, (_, i) => `<b style="--a:${(i + 1) * 30}deg"><span>${i + 1}</span></b>`).join('');
            el.innerHTML = `<div class="clk">${nums}<i class="h"></i><i class="m"></i><i class="s"></i><u></u></div><p class="plate"></p>`;
            every(el, 1000, () => {
                const d = new Date(), turn = (c, deg) => $(el, c).style.transform = `rotate(${deg}deg)`;
                turn('.h', d.getHours() * 30 + d.getMinutes() / 2);
                turn('.m', d.getMinutes() * 6);
                turn('.s', d.getSeconds() * 6);
                $(el, 'p').textContent = d.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
            });
        }],
        stopwatch: ['Cronômetro', 'fa-stopwatch', 'Apps', 'Conte o tempo com pausa e reinício.', el => {
            el.innerHTML = '<div class="watch"><div class="pushers"><button>Iniciar</button><button>Zerar</button></div><div class="face"><i class="hand"></i><output>00:00.0</output></div></div>';
            const [start, reset] = el.querySelectorAll('button');
            let total = 0, since = null;
            start.onclick = () => {
                if (since) { total += Date.now() - since; since = null; } else since = Date.now();
                start.textContent = since ? 'Pausar' : 'Iniciar';
            };
            reset.onclick = () => { total = 0; since = null; start.textContent = 'Iniciar'; };
            every(el, 100, () => {
                const t = total + (since ? Date.now() - since : 0);
                $(el, '.hand').style.transform = `rotate(${t % 60000 * 0.006}deg)`;
                $(el, 'output').textContent = `${String(Math.floor(t / 60000)).padStart(2, '0')}:${(t % 60000 / 1000).toFixed(1).padStart(4, '0')}`;
            });
        }],
        convert: ['Conversor', 'fa-right-left', 'Apps', 'Converte medidas de distância, peso e temperatura.', el => {
            const kinds = [['km → milhas', v => v * 0.621371], ['milhas → km', v => v / 0.621371], ['kg → libras', v => v * 2.20462],
                ['libras → kg', v => v / 2.20462], ['°C → °F', v => v * 9 / 5 + 32], ['°F → °C', v => (v - 32) * 5 / 9]];
            el.innerHTML = '<select></select><input type="number" value="1"><output></output>';
            const select = $(el, 'select'), input = $(el, 'input');
            kinds.forEach(([label], i) => select.add(new Option(label, i)));
            const run = () => $(el, 'output').textContent = input.value === '' ? '—' : kinds[select.value][1](+input.value).toLocaleString('pt-BR', { maximumFractionDigits: 3 });
            select.onchange = input.oninput = run;
            run();
        }],
        dice: ['Dados', 'fa-dice', 'Jogos', 'Role dois dados.', el => {
            const pips = ['5', '19', '159', '1379', '13579', '134679']; // casas da grade 3x3
            const die = n => `<div class="die">${[...pips[n]].map(p => `<i style="grid-area:${Math.ceil(p / 3)}/${(p - 1) % 3 + 1}"></i>`).join('')}</div>`;
            el.innerHTML = `<div class="felt">${die(0)}${die(4)}</div><button>Rolar</button><p></p>`;
            $(el, 'button').onclick = () => {
                const a = Math.random() * 6 | 0, b = Math.random() * 6 | 0;
                $(el, '.felt').innerHTML = die(a) + die(b);
                $(el, '.felt').classList.add('rolled');
                $(el, 'p').textContent = 'Total: ' + (a + b + 2);
            };
        }],
        memory: ['Memória', 'fa-clone', 'Jogos', 'Encontre os pares com o menor número de jogadas.', el => {
            function start() {
                const cards = ['apple-whole', 'rocket', 'music', 'star', 'cat', 'leaf', 'futbol', 'dice'].flatMap(c => [c, c]);
                for (let i = cards.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [cards[i], cards[j]] = [cards[j], cards[i]]; }
                el.innerHTML = '<div class="mem"></div><p>Jogadas: 0</p><button>Novo jogo</button>';
                $(el, 'button').onclick = start;
                let open = [], moves = 0, pairs = 0;
                cards.forEach(c => {
                    const card = document.createElement('button');
                    card.onclick = () => {
                        if (open.length === 2 || card.dataset.icon) return;
                        card.dataset.icon = c;
                        card.innerHTML = `<i class="fas fa-${c}"></i>`;
                        open.push(card);
                        if (open.length < 2) return;
                        $(el, 'p').textContent = 'Jogadas: ' + ++moves;
                        if (open[0].dataset.icon === open[1].dataset.icon) {
                            open = [];
                            if (++pairs === 8) {
                                const best = Math.min(moves, read('glossows_hi_memory', Infinity) || Infinity);
                                write('glossows_hi_memory', best);
                                $(el, 'p').textContent = `Você venceu em ${moves} jogadas. Recorde: ${best}`;
                            }
                        } else setTimeout(() => { open.forEach(x => { x.innerHTML = ''; delete x.dataset.icon; }); open = []; }, 700);
                    };
                    $(el, '.mem').appendChild(card);
                });
            }
            start();
        }],
        todo: ['Lembretes', 'fa-list-check', 'Apps', 'Lista de tarefas que fica salva no sistema.', el => {
            el.innerHTML = '<form><input placeholder="Nova tarefa" maxlength="60"><button>Adicionar</button></form><ul></ul>';
            const tasks = read('glossows_todo', []);
            const draw = () => {
                const ul = $(el, 'ul');
                ul.innerHTML = '';
                tasks.forEach((t, i) => {
                    const li = document.createElement('li');
                    li.innerHTML = '<input type="checkbox"><span></span><button type="button"><i class="fas fa-xmark"></i></button>';
                    const [check, text, del] = li.children;
                    check.checked = t.done;
                    text.textContent = t.text;
                    check.onchange = () => { t.done = check.checked; write('glossows_todo', tasks); };
                    del.onclick = () => { tasks.splice(i, 1); write('glossows_todo', tasks); draw(); };
                    ul.appendChild(li);
                });
            };
            $(el, 'form').onsubmit = e => {
                e.preventDefault();
                const input = $(el, 'input'), text = input.value.trim();
                if (!text) return;
                tasks.push({ text, done: false });
                write('glossows_todo', tasks);
                input.value = '';
                draw();
            };
            draw();
        }]
    };

    extra.pinball = ['Pinball', 'fa-circle-dot', 'Jogos', 'Mesa Silicon Dreams em CGI retrô.', el => window.mountPinball(el)];

    /* ---------- Catálogo e ícones ---------- */
    const games = ['snake', 'ttt', 'tetris', 'mines', 'breakout', 'glosspong', 'glossybird', 'lou'];
    const removable = [...games, 'paint', 'music', 'glossplay'];
    const catalog = apps.filter(a => removable.includes(a.id)).map(a => ({
        id: a.id, name: a.name, icon: a.icon, builtin: true,
        kind: games.includes(a.id) ? 'Jogos' : 'Apps', text: 'App que veio com o Glossows XP.'
    }));
    Object.entries(extra).forEach(([id, [name, icon, kind, text]]) => {
        catalog.push({ id, name, icon, kind, text });
        apps.push({ id, name, icon, color: 'text-white' });
    });
    apps.push({ id: 'store', name: 'Market', icon: 'fa-bag-shopping', color: 'text-green-300' });

    const installed = new Set(read('glossows_installed', []));
    const removed = new Set(read('glossows_removed', []));
    const has = app => app.builtin ? !removed.has(app.id) : installed.has(app.id);
    const iconOf = id => [...desktop.querySelectorAll('.icon')].find(el => (el.dataset.app || '') === id);
    const byName = name => apps.find(a => a.name === name);
    desktop.querySelectorAll('.icon').forEach(el => el.dataset.app = byName(el.textContent.trim())?.id || '');
    function syncIcon(id, show) {
        let el = iconOf(id);
        if (!el && show) {
            const app = apps.find(a => a.id === id);
            el = document.createElement('div');
            el.className = 'icon';
            el.dataset.app = id;
            el.innerHTML = `<div class="icon-img"><i class="fas ${app.icon} ${app.color}"></i></div><div class="text-xs font-semibold drop-shadow-md">${app.name}</div>`;
            el.onclick = () => openApp(id);
            desktop.appendChild(el);
        }
        if (el) el.style.display = show ? '' : 'none';
    }
    catalog.forEach(app => syncIcon(app.id, has(app)));
    syncIcon('store', true);

    function setInstalled(app, on) {
        const set = app.builtin ? removed : installed;
        (app.builtin ? !on : on) ? set.add(app.id) : set.delete(app.id);
        write(app.builtin ? 'glossows_removed' : 'glossows_installed', [...set]);
        syncIcon(app.id, on);
        if (!on) area.querySelectorAll(`.window[data-app="${app.id}"]`).forEach(w => closeWindow(w.id));
    }

    /* ---------- Central de notificações (gaveta no estilo Android 2.x) ---------- */
    let notes = read('glossows_notes', []), unread = read('glossows_unread', 0);
    const downloads = new Map(); // id -> { app, pct }; continua mesmo com a loja fechada
    const tray = document.createElement('button');
    tray.id = 'tray-btn';
    tray.title = 'Notificações';
    tray.innerHTML = '<i class="fas fa-bell"></i><b></b>';
    const clockBox = document.getElementById('task-time').parentElement;
    const trayWrap = document.createElement('div');
    trayWrap.className = 'tray-wrap';
    clockBox.before(trayWrap);
    trayWrap.append(tray, clockBox);
    const drawer = document.createElement('div');
    drawer.id = 'drawer';
    drawer.hidden = true;
    drawer.innerHTML = '<header><span></span><button>Limpar</button></header><div class="ongoing"></div><div class="list"></div>';
    document.body.appendChild(drawer);

    function badge() {
        const b = $(tray, 'b');
        b.textContent = unread > 9 ? '9+' : unread;
        b.hidden = !unread;
        tray.classList.toggle('busy', downloads.size > 0);
    }
    function noteRow(icon, title, text, extraEl) {
        const row = document.createElement('div');
        row.className = 'note';
        row.innerHTML = `<i class="fas ${icon}"></i><span><b></b><small></small></span><time></time>`;
        $(row, 'b').textContent = title;
        $(row, 'small').textContent = text;
        if (extraEl) $(row, 'span').appendChild(extraEl);
        return row;
    }
    function drawOngoing() {
        const box = $(drawer, '.ongoing');
        box.replaceChildren(...[...downloads.values()].map(({ app, pct }) => {
            const bar = document.createElement('progress');
            bar.max = 100;
            bar.value = pct;
            return noteRow('fa-download', 'Baixando ' + app.name, pct + '%', bar);
        }));
    }
    function drawNotes() {
        const list = $(drawer, '.list');
        list.replaceChildren(...notes.map(n => {
            const row = noteRow(n.icon, n.title, n.text);
            $(row, 'time').textContent = new Date(n.at).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
            if (n.app) row.onclick = () => {
                const app = catalog.find(a => a.id === n.app);
                if (app && has(app)) { drawer.hidden = true; openApp(app.id); }
            };
            return row;
        }));
        if (!notes.length) list.textContent = 'Nenhuma notificação.';
    }
    function notify(icon, title, text, app) {
        notes.unshift({ icon, title: String(title), text: String(text), app, at: Date.now() });
        notes.length = Math.min(notes.length, 30);
        if (drawer.hidden) unread++; else drawNotes();
        write('glossows_notes', notes);
        write('glossows_unread', unread);
        badge();
    }
    tray.onclick = () => {
        drawer.hidden = !drawer.hidden;
        if (drawer.hidden) return;
        unread = 0;
        write('glossows_unread', 0);
        $(drawer, 'header span').textContent = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
        drawOngoing();
        drawNotes();
        badge();
    };
    $(drawer, 'header button').onclick = () => { notes = []; unread = 0; write('glossows_notes', notes); write('glossows_unread', 0); drawNotes(); badge(); };
    document.addEventListener('pointerdown', e => { if (!e.target.closest('#drawer, #tray-btn')) drawer.hidden = true; });

    // guarda os avisos e conquistas que o sistema já exibe
    const toast = window._showToast, popup = window.showAchievementPopup;
    window._showToast = (message, type) => { toast(message, type); notify('fa-circle-info', 'Sistema', message); };
    window.showAchievementPopup = ach => { popup(ach); notify('fa-trophy', ach.name, ach.desc); };
    badge();

    function download(app) {
        if (downloads.has(app.id)) return;
        const item = { app, pct: 0 };
        downloads.set(app.id, item);
        badge();
        const timer = setInterval(() => {
            item.pct += 2;
            if (item.pct >= 100) {
                clearInterval(timer);
                downloads.delete(app.id);
                setInstalled(app, true);
                toast(app.name + ' instalado!', 'success');
                notify(app.icon, app.name, 'Instalado. Toque para abrir.', app.id);
            }
            if (!drawer.hidden) drawOngoing();
        }, 80);
    }

    /* ---------- Ficha dos apps: descrição, nota inicial e permissões ---------- */
    const info = {
        snake: [4.5, 'Guie a cobrinha, coma para crescer e fuja das paredes e do próprio rabo.'],
        ttt: [4.1, 'O clássico três em linha, riscado numa lousa, contra o computador.'],
        tetris: [4.8, 'Encaixe as peças que caem e complete linhas antes que a pilha chegue ao topo.'],
        mines: [4.3, 'Abra as casas, marque as bandeiras e não pise em nenhuma bomba.'],
        breakout: [4.4, 'Rebata a bola com a raquete, quebre os blocos e pegue os poderes.'],
        glosspong: [4.2, 'Pingue-pongue brilhante contra o computador ou um amigo.'],
        glossybird: [3.9, 'Bata as asas na hora certa e passe entre os obstáculos.'],
        lou: [4.6, 'Seu bichinho virtual: cuide do Lou para ele ficar contente.'],
        paint: [4.0, 'Desenhe e pinte com pincel e cores.'],
        music: [4.5, 'Ouça suas músicas com capas e skins, inclusive uma de tocador portátil.'],
        glossplay: [4.2, 'Assista vídeos com skins e controles completos.'],
        pinball: [4.8, 'Mesa com rampa, alvos e bumpers em CGI dos anos 90.', 'Armazenamento: salvar seu recorde'],
        clock: [4.3, 'Relógio de parede com aro de madeira e a data numa plaquinha de latão.'],
        stopwatch: [4.4, 'Cronômetro de bolso cromado, com pausa e reinício.'],
        convert: [4.0, 'Distância, peso e temperatura convertidos enquanto você digita.'],
        dice: [3.8, 'Dois dados sobre feltro para resolver a sorte.'],
        memory: [4.6, 'Vire as cartas, ache os oito pares e bata seu recorde de jogadas.', 'Armazenamento: salvar seu recorde'],
        todo: [4.5, 'Anote tarefas e marque o que já fez.', 'Armazenamento: salvar suas tarefas']
    };
    const ratings = read('glossows_ratings', {});
    const rating = id => ratings[id] ?? info[id]?.[0] ?? 4;
    const stars = id => [1, 2, 3, 4, 5].map(n =>
        `<i class="${rating(id) >= n - .25 ? 'fas fa-star' : rating(id) >= n - .75 ? 'fas fa-star-half-stroke' : 'far fa-star'}" data-star="${n}"></i>`).join('');
    catalog.forEach(app => app.text = info[app.id]?.[1] || app.text);

    /* ---------- Loja ---------- */
    function mountStore(el) {
        let tab = 'Apps', query = '';
        el.innerHTML = `<header><i class="fas fa-bag-shopping"></i> Market <input type="search" placeholder="Pesquisar"></header>
            <nav></nav><section></section>`;
        const list = $(el, 'section'), nav = $(el, 'nav');
        ['Apps', 'Jogos', 'Meus apps'].forEach(name => {
            const b = document.createElement('button');
            b.textContent = name;
            b.onclick = () => { tab = name; draw(); };
            nav.appendChild(b);
        });
        $(el, 'input').oninput = e => { query = e.target.value.toLowerCase(); draw(); };
        const tile = app => `<span class="mk-icon"><i class="fas ${app.icon}"></i></span>`;
        function draw() {
            [...nav.children].forEach(b => b.classList.toggle('on', b.textContent === tab));
            list.innerHTML = '';
            const found = catalog.filter(a => query ? a.name.toLowerCase().includes(query) : tab === 'Meus apps' ? has(a) : a.kind === tab);
            found.forEach(app => {
                const row = document.createElement('button');
                row.className = 'mk-row';
                row.innerHTML = `${tile(app)}<span><b>${app.name}</b><small>Renan Studios</small><span class="mk-stars">${stars(app.id)}</span></span><em>${has(app) ? 'Instalado' : 'Grátis'}</em>`;
                row.onclick = () => detail(app);
                list.appendChild(row);
            });
            if (!found.length) list.textContent = 'Nenhum app encontrado.';
        }
        function detail(app) {
            list.innerHTML = `<div class="mk-row">${tile(app)}<span><b>${app.name}</b><small>Renan Studios</small></span></div>
                <div class="mk-actions"></div><div class="mk-rate"><span class="mk-stars">${stars(app.id)}</span><small>${ratings[app.id] ? 'Sua nota' : 'Toque para avaliar'}</small></div><p>${app.text}</p>`;
            $(list, '.mk-rate .mk-stars').onclick = e => {
                if (!e.target.dataset.star) return;
                ratings[app.id] = +e.target.dataset.star;
                write('glossows_ratings', ratings);
                detail(app);
            };
            const actions = $(list, '.mk-actions');
            const button = (label, fn, green) => {
                const b = document.createElement('button');
                b.textContent = label;
                if (green) b.className = 'green';
                b.onclick = fn;
                actions.appendChild(b);
            };
            button('Voltar', draw);
            if (downloads.has(app.id)) {
                const bar = document.createElement('progress');
                bar.max = 100;
                actions.appendChild(bar);
                every(bar, 80, () => downloads.has(app.id) ? bar.value = downloads.get(app.id).pct : detail(app));
            } else if (has(app)) {
                button('Abrir', () => openApp(app.id), true);
                button('Desinstalar', () => { setInstalled(app, false); detail(app); });
            } else button('Instalar', () => permissions(app), true);
        }
        function permissions(app) {
            list.innerHTML = `<div class="mk-row">${tile(app)}<span><b>${app.name}</b><small>Este app pode acessar:</small></span></div>
                <div class="mk-perm"><i class="fas fa-shield-halved"></i> ${info[app.id]?.[2] || 'Nenhuma permissão especial'}</div>
                <div class="mk-actions"><button>Cancelar</button><button class="green">Aceitar e baixar</button></div>`;
            const [cancel, accept] = list.querySelectorAll('.mk-actions button');
            cancel.onclick = () => detail(app);
            accept.onclick = () => { download(app); detail(app); };
        }
        draw();
    }

    new MutationObserver(muts => muts.forEach(m => m.addedNodes.forEach(win => {
        if (!win.classList?.contains('window')) return;
        const id = windowState[win.id]?.app?.id;
        if (id !== 'store' && !extra[id]) return;
        win.dataset.app = id;
        const el = document.createElement('div');
        el.className = id === 'store' ? 'mk' : 'mini';
        $(win, '.window-content').replaceChildren(el);
        win.style.width = id === 'store' ? '380px' : '300px';
        win.style.height = id === 'store' ? '470px' : '360px';
        id === 'store' ? mountStore(el) : extra[id][4](el);
    }))).observe(area, { childList: true });
})();

/* Pinball "Silicon Dreams": mesa em CGI no estilo Bryce 3D / POV-Ray */
(() => {
    const W = 400, H = 640, R = 9, G = 900, TAU = Math.PI * 2;
    const css = document.createElement('style');
    css.textContent = `.window[data-app="pinball"]{width:min(680px,100vw);height:min(690px,calc(100vh - 56px))}
.window[data-app="pinball"] .window-content{padding:0;overflow:hidden;flex:1 1 0;min-height:0}
.pb{box-sizing:border-box;display:flex;height:100%;padding:4px;background:#000}
.pb canvas{width:100%;height:100%;object-fit:contain;touch-action:none}`;
    document.head.append(css);

    /* ---------- ray tracer ---------- */
    const norm = v => { const l = Math.hypot(...v); return v.map(c => c / l); };
    const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const mix = (a, b, t) => a.map((c, i) => c + (b[i] - c) * t);
    const sun = norm([-.35, .16, 1]);
    const ridge = x => .06 + .07 * Math.abs(Math.sin(x * 3.1)) + .035 * Math.abs(Math.sin(x * 8.7 + 2)) + .012 * Math.sin(x * 31);
    function env(o, d) {
        if (d[1] < 0) { // piso xadrez infinito com neblina
            const t = o[1] / -d[1], x = o[0] + d[0] * t, z = o[2] + d[2] * t;
            const c = (Math.floor(x) + Math.floor(z)) & 1 ? [235, 225, 255] : [52, 16, 92];
            return mix(c, [255, 120, 150], 1 - Math.exp(-t / 22));
        }
        const s = Math.max(0, dot(d, sun));
        let c = d[1] < .25 ? mix([255, 135, 95], [130, 40, 150], d[1] / .25) : mix([130, 40, 150], [8, 6, 45], Math.min(1, (d[1] - .25) * 2));
        c = mix(c, [255, 240, 170], Math.min(1, s ** 900 + s ** 30 * .45));
        const a = Math.atan2(d[0], d[2]), h = ridge(a);
        if (d[1] < h) c = mix([40, 14, 80], [190, 70, 160], Math.max(0, (d[1] - h) * 14 + 1) * .7);
        else if (d[1] > .3 && Math.abs(Math.sin(a * 913 + d[1] * 5171) * Math.sin(d[1] * 2377)) > .996) c = [255, 255, 255];
        return c;
    }
    function hit(o, d, c, r) {
        const oc = o.map((v, i) => v - c[i]), b = dot(oc, d), q = b * b - dot(oc, oc) + r * r;
        return q < 0 || -b - Math.sqrt(q) < 0 ? 0 : -b - Math.sqrt(q);
    }
    function canvas(w, h, pixel) {
        const c = Object.assign(document.createElement('canvas'), { width: w, height: h }), g = c.getContext('2d'), im = g.createImageData(w, h);
        for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) im.data.set(pixel(x, y), (y * w + x) * 4);
        g.putImageData(im, 0, 0);
        return c;
    }
    const RAMP = [[[300, 240], [384, 90], [300, 24], [195, 26]], [[195, 26], [50, 28], [24, 130], [42, 440]]];
    const rampAt = t => {
        const [a, b, c, d] = RAMP[t < .5 ? 0 : 1], u = Math.min(1, t * 2 % 2 || (t >= 1 ? 1 : 0)), m = 1 - u;
        return [0, 1].map(i => m ** 3 * a[i] + 3 * m * m * u * b[i] + 3 * m * u * u * c[i] + u ** 3 * d[i]);
    };
    const TOP = .74;
    const scale = y => TOP + (1 - TOP) * y / H;
    const P = (x, y, z = 0) => { const s = scale(y); return [200 + (x - 200) * s * .98, 30 + (TOP * y + (1 - TOP) * y * y / (2 * H)) / (H * (1 + TOP) / 2) * 604 - z * s]; };
    const poly = (g, pts, fill, edge, w = 1.5) => {
        g.beginPath(); pts.forEach((q, i) => g[i ? 'lineTo' : 'moveTo'](...q)); g.closePath();
        if (fill) { g.fillStyle = fill; g.fill(); }
        if (edge) { g.lineWidth = w; g.strokeStyle = edge; g.stroke(); }
    };
    const disc = (g, x, y, r, fill, z = 0, edge) => {
        const [X, Y] = P(x, y, z), s = scale(y);
        g.beginPath(); g.ellipse(X, Y, r * s, r * s * .82, 0, 0, TAU); g.fillStyle = fill; g.fill();
        if (edge) { g.lineWidth = 1.5; g.strokeStyle = edge; g.stroke(); }
    };
    const cyl = (g, x, y, r, h, side, top) => {
        for (let z = 0; z < h; z += 1.5) disc(g, x, y, r, side, z);
        disc(g, x, y, r, top, h, '#fff');
    };
    const wall = (g, a, b, c, d, h = 13, face = '#7d86ac', cap = '#f2f4ff') => {
        poly(g, [P(a, b), P(c, d), P(c, d, h), P(a, b, h)], face);
        g.beginPath(); g.moveTo(...P(a, b, h)); g.lineTo(...P(c, d, h)); g.lineWidth = 3; g.strokeStyle = cap; g.stroke();
    };
    function table() {
        const c = Object.assign(document.createElement('canvas'), { width: W, height: H }), g = c.getContext('2d');
        const radial = (x, y, r, ...cs) => { const l = g.createRadialGradient(x, y, 0, x, y, r); cs.forEach((v, i) => l.addColorStop(i / (cs.length - 1), v)); return l; };
        const dot = (x, y, r, fill) => { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = fill; g.fill(); };
        const ring = (r, w, col) => { g.beginPath(); g.arc(185, 345, r, 0, TAU); g.lineWidth = w; g.strokeStyle = col; g.stroke(); };
        g.fillStyle = radial(185, 345, 430, '#2a63c8', '#16287a', '#070a30'); g.fillRect(0, 0, W, H);
        // relâmpagos suaves e estrelas
        let seed = 11;
        const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
        g.strokeStyle = 'rgba(130,200,255,.16)'; g.lineWidth = 1.5;
        for (let i = 0; i < 26; i++) {
            const a = i / 26 * TAU; let x = 185, y = 345;
            g.beginPath(); g.moveTo(x, y);
            for (let j = 0; j < 9; j++) { x += Math.cos(a) * 30 + rnd() * 26 - 13; y += Math.sin(a) * 30 + rnd() * 26 - 13; g.lineTo(x, y); }
            g.stroke();
        }
        for (let i = 0; i < 150; i++) dot(rnd() * W, rnd() * H, rnd() * 1.4, '#cfe4ff');
        // medalhão central
        dot(185, 345, 96, radial(185, 345, 96, '#7fe8ff', '#1a78c0', '#0c2c70'));
        ring(96, 6, '#c8d4ff'); ring(84, 2, '#ffd84a'); ring(46, 3, '#bfe8ff');
        // topo: ninho dos bumpers
        dot(185, 185, 100, radial(185, 185, 100, 'rgba(255,90,200,.75)', 'rgba(120,20,140,.45)', 'rgba(0,0,0,0)'));
        // estrela roxa entre as palhetas
        const star = (R1, R2, fill) => poly(g, Array.from({ length: 22 }, (_, i) => { const a = Math.PI + i * Math.PI / 21, r = i % 2 ? R2 : R1; return [185 + r * Math.cos(a), 640 + r * Math.sin(a)]; }), fill, '#fff', 1);
        star(175, 80, '#5a1c9a'); star(118, 58, '#a03cd0');
        // faixas das pistas laterais e do lançador
        for (const [x, col] of [[20, '#c02048'], [320, '#c02048']]) poly(g, [[x, 420], [x + 30, 420], [x + 30, 500], [x, 500]], col);
        g.fillStyle = '#05061a'; g.fillRect(356, 232, 30, 408);
        for (let y = 580; y > 260; y -= 30) dot(371, y, 4, y % 60 ? '#ffb320' : '#ff4a2a');
        // cantos externos
        g.beginPath(); g.rect(0, 0, W, H); g.moveTo(14, 640); g.lineTo(14, 195); g.arc(200, 195, 186, Math.PI, TAU); g.lineTo(386, 640); g.closePath();
        g.fillStyle = '#1b0c2c'; g.fill('evenodd');
        for (const [x, y] of [[40, 45], [362, 45]]) dot(x, y, 26, radial(x, y, 26, '#fff', '#ff5a7a', 'rgba(120,0,40,0)'));
        return c;
    }
    // inclina a arte plana e levanta as paredes: camada fixa da mesa
    function stage(flat, walls, slings) {
        const c = Object.assign(document.createElement('canvas'), { width: 640, height: H }), g = c.getContext('2d');
        g.fillStyle = '#000'; g.fillRect(0, 0, 640, H);
        for (let y = 0; y < H; y += 2) {
            const [x0, y0] = P(0, y), [x1] = P(W, y), [, y1] = P(0, y + 2);
            g.drawImage(flat, 0, y, W, 2, x0, y0, x1 - x0, y1 - y0 + .7);
        }
        for (const [a, b] of [[0, -1], [W, 1]]) poly(g, [P(a, 0, 20), P(a, H, 20), [P(a, H, 20)[0] + b * 9, H], [P(a, 0, 20)[0] + b * 9, P(a, 0, 20)[1]]], '#565c74', '#c8cee6');
        [...walls].sort((a, b) => a[1] - b[1]).forEach(w => wall(g, ...w));
        for (const [a, b, cx, d] of slings) {
            poly(g, [P(a, b, 14), P(a, d - 25, 14), P(cx, d, 14)], 'rgba(60,140,255,.6)', '#fff');
            wall(g, a, b, cx, d, 14, '#c0203a', '#ff8a9a');
            g.beginPath(); // raio
            [[a, b + 18], [(a * 2 + cx) / 3, b + 42], [a + (cx - a) * .2, b + 46], [(a + cx) / 2, d - 16]].forEach((q, i) => g[i ? 'lineTo' : 'moveTo'](...P(...q, 15)));
            g.lineWidth = 2.5; g.strokeStyle = '#eaffff'; g.stroke();
        }
        return c;
    }
    const liftAt = t => 28 * Math.sin(Math.PI * Math.min(1, t));
    function rampLayer() {
        const c = Object.assign(document.createElement('canvas'), { width: 640, height: H }), g = c.getContext('2d');
        const side = k => Array.from({ length: 49 }, (_, i) => {
            const t = i / 48, [x, y] = rampAt(t), [a, b] = rampAt(Math.min(1, t + .01)), [cx, d] = rampAt(Math.max(0, t - .01)), n = Math.hypot(a - cx, b - d) || 1;
            return P(x - (b - d) / n * k, y + (a - cx) / n * k, liftAt(t));
        });
        const l = side(-13), r = side(13);
        for (let i = 4; i < 48; i += 8) { const [x, y] = rampAt(i / 48); g.fillStyle = '#9aa2c4'; const [X, Y] = P(x, y, liftAt(i / 48)); g.fillRect(X - 1.5, Y, 3, P(x, y)[1] - Y); }
        poly(g, [...l, ...r.slice().reverse()], 'rgba(190,90,255,.38)');
        for (const pts of [l, r]) for (const [w, col, dy] of [[5, '#6a1c90', 0], [2.5, '#f4d8ff', -5]]) {
            g.beginPath(); pts.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x, y + dy)); g.lineWidth = w; g.strokeStyle = col; g.stroke();
        }
        return c;
    }
    // esfera espelhada (bola e bumpers), refletindo o mesmo mundo
    const sphere = (r, tint) => canvas(r * 4, r * 4, (x, y) => {
        const u = (x + .5) / (r * 2) - 1, v = 1 - (y + .5) / (r * 2), q = u * u + v * v;
        if (q > 1) return [0, 0, 0, 0];
        const n = [u, v, -Math.sqrt(1 - q)], k = 2 * n[2], ref = [-k * n[0], -k * n[1], 1 - k * n[2]];
        const spec = Math.max(0, dot(n, norm([-.5, .6, -.6]))) ** 40;
        return [...mix(mix(env([0, 2, 0], norm(ref)), tint, .25), [255, 255, 255], spec), Math.min(1, (1 - q) * r * 2) * 255];
    });

    let art;
    window.mountPinball = el => {
        art ||= { bg: table(), ball: sphere(R, [200, 220, 255]), bump: sphere(26, [255, 60, 190]), lit: sphere(26, [255, 255, 120]) };
        el.className = 'pb';
        el.innerHTML = `<canvas width="640" height="640"></canvas>`;
        const cv = el.querySelector('canvas'), g = cv.getContext('2d');
        let best = +localStorage.getItem('glossows_pinball') || 0;
        let score, lives, multi, ball, charge, holding, lit, last = 0;
        const keys = { l: false, r: false };
        const flips = [{ x: 100, y: 570, rest: .5, up: -.5, k: 'l' }, { x: 270, y: 570, rest: Math.PI - .5, up: Math.PI + .5, k: 'r' }];
        flips.forEach(f => { f.a = f.rest; f.w = 0; });
        const bumpers = [[138, 166], [232, 166], [185, 222]].map(([x, y]) => ({ x, y, t: 0 }));
        const targets = [145, 185, 225].map(x => ({ x, y: 92, on: false })); // pistas do topo
        const drops = [272, 298, 324, 350].map(y => ({ x: 40, y, down: false }));
        const stands = [268, 298, 328].map(y => ({ x: 345, y: y + 62, on: false }));
        const posts = [[70, 450], [300, 450], [96, 385], [274, 385]];
        const guides = [125, 165, 205, 245].map(x => [x, 70, x, 112]);
        let ramp = -1, held = 0, spin = 0, spinV = 0, clock = 0;
        const walls = [[14, 195, 14, 500], [14, 500, 100, 568], [356, 500, 270, 568], [356, 232, 356, 640], [386, 195, 386, 640], [356, 610, 386, 610],
            [70, 450, 70, 505], [70, 505, 112, 530], [300, 450, 300, 505], [300, 505, 258, 530]];
        for (let i = 0; i < 32; i++) { // abóbada
            const a = Math.PI + i * Math.PI / 32, b = a + Math.PI / 32;
            walls.push([200 + 186 * Math.cos(a), 195 + 186 * Math.sin(a), 200 + 186 * Math.cos(b), 195 + 186 * Math.sin(b)]);
        }
        walls.push(...guides);
        const slings = [[70, 450, 112, 530], [300, 450, 258, 530]];
        const skip = w => w[1] === w[3] && w[1] === 610;
        const base = stage(art.bg, walls.filter(w => !skip(w)), slings), over = rampLayer();

        let audio;
        const beep = (f, t = .08) => {
            audio ||= new (window.AudioContext || window.webkitAudioContext)();
            const o = audio.createOscillator(), v = audio.createGain();
            o.type = 'square'; o.frequency.value = f;
            v.gain.setValueAtTime(.05, audio.currentTime); v.gain.exponentialRampToValueAtTime(.001, audio.currentTime + t);
            o.connect(v).connect(audio.destination); o.start(); o.stop(audio.currentTime + t);
        };
        const add = n => { score += n * multi; if (score > best) { best = score; localStorage.setItem('glossows_pinball', best); } };
        const serve = () => { ball = { x: 371, y: 600, vx: 0, vy: 0 }; charge = 0; };
        const reset = () => { score = 0; lives = 3; multi = 1; lit = 0; targets.forEach(t => t.on = false); drops.forEach(t => t.down = false); stands.forEach(t => t.on = false); ramp = -1; held = 0; serve(); };
        const inLane = () => ball.x > 356 && ball.y > 585 && Math.abs(ball.vy) < 40;

        // colisão da bola com um segmento (cápsula de raio th)
        function seg(x1, y1, x2, y2, th, bounce, vel) {
            const dx = x2 - x1, dy = y2 - y1;
            const t = Math.max(0, Math.min(1, ((ball.x - x1) * dx + (ball.y - y1) * dy) / (dx * dx + dy * dy)));
            const px = x1 + dx * t, py = y1 + dy * t, d = Math.hypot(ball.x - px, ball.y - py);
            if (d >= R + th || !d) return false;
            const nx = (ball.x - px) / d, ny = (ball.y - py) / d;
            const [sx, sy] = vel ? vel(px, py) : [0, 0];
            ball.x = px + nx * (R + th); ball.y = py + ny * (R + th);
            const vn = (ball.vx - sx) * nx + (ball.vy - sy) * ny;
            if (vn < 0) { ball.vx -= (1 + bounce) * vn * nx; ball.vy -= (1 + bounce) * vn * ny; }
            return vn < -60;
        }
        function circle(c, r, kick) {
            const d = Math.hypot(ball.x - c.x, ball.y - c.y);
            if (d >= R + r || !d) return false;
            const nx = (ball.x - c.x) / d, ny = (ball.y - c.y) / d, vn = ball.vx * nx + ball.vy * ny;
            ball.x = c.x + nx * (R + r); ball.y = c.y + ny * (R + r);
            ball.vx += nx * (kick - Math.min(0, vn) * 1.7); ball.vy += ny * (kick - Math.min(0, vn) * 1.7);
            return true;
        }
        function step(dt) {
            for (const f of flips) {
                const goal = keys[f.k] && lives ? f.up : f.rest, old = f.a;
                f.a += Math.max(-16 * dt, Math.min(16 * dt, goal - f.a));
                f.w = (f.a - old) / dt;
            }
            spin += spinV * dt; spinV *= 1 - dt;
            if (!lives) return;
            if (ramp >= 0) { // bola na rampa de arame
                ramp += dt / 1.3;
                [ball.x, ball.y] = rampAt(Math.min(1, ramp));
                if (ramp >= 1) { ramp = -1; ball.vx = 0; ball.vy = 120; }
                return;
            }
            if (held > 0) { // presa no buraco
                held -= dt;
                ball.x = 185; ball.y = 350; ball.vx = ball.vy = 0;
                if (held <= 0) { ball.y = 334; ball.vx = Math.random() * 300 - 150; ball.vy = -620; held = -.6; beep(520, .15); }
                return;
            }
            if (held < 0) held = Math.min(0, held + dt);
            if (holding && inLane()) charge = Math.min(1, charge + dt);
            ball.vy += G * dt;
            const v = Math.hypot(ball.vx, ball.vy);
            if (v > 1400) { ball.vx *= 1400 / v; ball.vy *= 1400 / v; }
            ball.x += ball.vx * dt; ball.y += ball.vy * dt;
            walls.forEach(w => seg(...w, 2, .45));
            // portão de mão única: não deixa a bola voltar ao lançador
            if (ball.vy > 0 && ball.y < 232 - (ball.x - 356) * 1.2) seg(356, 232, 386, 196, 2, .4);
            for (const s of slings) if (seg(...s, 3, .5)) {
                ball.vx += s[0] < 185 ? 230 : -230; ball.vy -= 120; add(10); beep(330);
            }
            for (const f of flips) seg(f.x, f.y, f.x + 66 * Math.cos(f.a), f.y + 66 * Math.sin(f.a), 7, .3,
                (px, py) => [-(py - f.y) * f.w, (px - f.x) * f.w]);
            for (const b of bumpers) if (circle(b, 26, 280)) { b.t = .15; add(100); beep(660); }
            for (const t of targets) if (!t.on && Math.hypot(ball.x - t.x, ball.y - t.y) < 16) {
                t.on = true; add(300); beep(990, .12);
                if (targets.every(x => x.on)) { multi = Math.min(5, multi + 1); add(2000); beep(1320, .4); targets.forEach(x => x.on = false); }
            }
            for (const t of drops) if (!t.down && seg(t.x, t.y - 10, t.x, t.y + 10, 3, .5)) {
                t.down = true; add(250); beep(440, .1);
                if (drops.every(x => x.down)) { add(3000); beep(1100, .4); drops.forEach(x => x.down = false); }
            }
            for (const t of stands) if (seg(t.x + 4, t.y - 10, t.x - 4, t.y + 10, 3, .9)) {
                if (!t.on) { t.on = true; add(200); beep(780); }
                if (stands.every(x => x.on)) { add(1500); stands.forEach(x => x.on = false); }
            }
            for (const [x, y] of posts) circle({ x, y }, 6, 50);
            if (Math.hypot(ball.x - 62, ball.y - 190) < 18 && Math.abs(spinV) < 8 && Math.abs(ball.vy) > 80) { spinV = ball.vy / 25; add(150); beep(1500, .2); }
            if (!held && Math.hypot(ball.x - 185, ball.y - 350) < 13 && Math.hypot(ball.vx, ball.vy) < 750) { held = 1.2; add(1000); beep(330, .5); }
            if (ball.vy < -250 && Math.hypot(ball.x - 300, ball.y - 232) < 20) { ramp = 0; add(2500); beep(880, .6); }
            if (ball.y > 660) { lives--; multi = 1; beep(110, .5); if (lives) serve(); }
        }

        const line = (pts, w, c) => { g.beginPath(); pts.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](...p)); g.lineWidth = w; g.strokeStyle = c; g.stroke(); };
        const chrome = (pts, w) => { line(pts, w + 3, '#1b1438'); line(pts, w, '#8f9ac0'); line(pts, w * .35, '#fff'); };
        const lamp = (x, y, r, col, on) => {
            g.save(); if (on) { g.shadowColor = col; g.shadowBlur = 14; }
            disc(g, x, y, r, on ? col : '#1c2050', 0, '#aab4e8'); g.restore();
        };
        const sphereAt = (x, y, z) => { const [X, Y] = P(x, y, z + R), r = R * scale(y) * 1.15; disc(g, x + 5, y + 4, R, 'rgba(0,0,0,.4)', z); g.drawImage(art.ball, X - r, Y - r, r * 2, r * 2); };
        // mostrador de sete segmentos
        const SEG = ['abcdef', 'bc', 'abged', 'abgcd', 'fgbc', 'afgcd', 'afgedc', 'abc', 'abcdefg', 'abcdfg'];
        const POS = { a: [2, 0, 12, 3], b: [13, 2, 3, 12], c: [13, 16, 3, 12], d: [2, 27, 12, 3], e: [0, 16, 3, 12], f: [0, 2, 3, 12], g: [2, 14, 12, 3] };
        const digits = (n, x, y, len, col) => String(n).padStart(len, ' ').slice(-len).split('').forEach((ch, i) => {
            for (const k in POS) { const [a, b, w, h] = POS[k]; g.fillStyle = SEG[ch]?.includes(k) ? col : 'rgba(120,130,255,.1)'; g.fillRect(x + i * 22 + a, y + b, w, h); }
        });
        const box = (y, h) => {
            g.fillStyle = '#8a90a6'; g.fillRect(420, y, 210, h); g.fillStyle = '#e8ecff'; g.fillRect(420, y, 210, 3);
            g.fillStyle = '#05061c'; g.fillRect(426, y + 6, 198, h - 12);
        };
        const oval = (x, y, rx, ry, fill, rot = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, TAU); g.fillStyle = fill; g.fill(); };
        const shade = (x, y, r, a, b) => { const l = g.createRadialGradient(x - r * .4, y - r * .4, 1, x, y, r); l.addColorStop(0, a); l.addColorStop(1, b); return l; };
        function panel() {
            box(10, 290);
            for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(255,255,255,${.3 + .6 * Math.abs(Math.sin(i * 7 + clock))})`; g.fillRect(428 + i * 83 % 192, 18 + i * 137 % 270, 1.5, 1.5); }
            oval(478, 225, 44, 44, shade(478, 225, 44, '#d8ff9a', '#14402a'));
            oval(565, 85, 30, 30, shade(565, 85, 30, '#ffd08a', '#6a1040'));
            g.beginPath(); g.ellipse(565, 85, 52, 11, -.35, 0, TAU); g.lineWidth = 4; g.strokeStyle = '#8fe8ff'; g.stroke();
            const y = 165 + Math.sin(clock * 2) * 6;
            oval(525, y + 34, 16, 26, 'rgba(255,150,40,.7)');
            oval(525, y - 14, 36, 34, shade(525, y - 14, 36, '#fff', '#2a70d0'));
            oval(525, y + 6, 88, 25, shade(525, y + 6, 88, '#fff', '#5a3a9a'));
            for (let i = -3; i <= 3; i++) oval(525 + i * 23, y + 10, 5, 5, (Math.floor(clock * 5) + i + 9) % 3 ? '#ffe94a' : '#ff2fa0');
            box(308, 62); digits(score, 436, 324, 8, '#c9a0ff');
            box(376, 62); // recorde: troféu
            oval(452, 398, 12, 12, '#ffd23a'); g.fillStyle = '#ffd23a'; g.fillRect(449, 405, 6, 14); g.fillRect(442, 419, 20, 5);
            digits(best, 480, 392, 6, '#ffd23a');
            box(444, 76); // bolas restantes e multiplicador
            for (let i = 0; i < 3; i++) i < lives ? g.drawImage(art.ball, 444 + i * 34, 466, 30, 30) : oval(459 + i * 34, 481, 12, 12, '#1c2050');
            g.strokeStyle = '#5ffff0'; g.lineWidth = 3; g.beginPath(); g.moveTo(556, 473); g.lineTo(572, 489); g.moveTo(572, 473); g.lineTo(556, 489); g.stroke();
            digits(multi, 586, 466, 1, '#5ffff0');
            box(526, 104);
            for (let i = 0; i < 24; i++) { const a = i * TAU / 24; oval(525 + 80 * Math.cos(a), 578 + 34 * Math.sin(a), 4, 4, (i + Math.floor(clock * 8)) % 6 ? '#2a2f70' : '#5ffff0'); }
            oval(525, 578, 30, 30, shade(525, 578, 30, '#ff9a8a', '#80041c'));
            if (!lives) poly(g, [[515, 562], [543, 578], [515, 594]], Math.sin(clock * 6) > 0 ? '#fff' : '#ffe94a');
        }
        function draw() {
            clock = performance.now() / 1000;
            const blink = Math.floor(clock * 8);
            g.lineCap = 'round';
            g.drawImage(base, 0, 0);
            for (let i = 0; i < 24; i++) { const a = i * TAU / 24; lamp(185 + 70 * Math.cos(a), 345 + 70 * Math.sin(a), 4.5, i % 2 ? '#ff5a3a' : '#ffe94a', (blink + i) % 6 === 0); }
            for (let i = 0; i < 8; i++) { const a = i * TAU / 8; lamp(185 + 32 * Math.cos(a), 345 + 32 * Math.sin(a), 4, '#5ffff0', held > 0 && (blink + i) % 2); }
            disc(g, 185, 345, 17, '#e8ecff'); disc(g, 185, 345, 13, '#02030c');
            for (const t of targets) lamp(t.x, t.y, 8, '#ffe94a', t.on);
            for (let i = 0; i < 5; i++) lamp(125 + i * 30, 520 - Math.sin(i * Math.PI / 4) * 30, 7, '#5ffff0', multi > i);
            for (let i = 0; i < 3; i++) lamp(300, 262 + i * 24, 6, '#ff8a20', blink % 3 === 2 - i);
            for (const x of [33, 335]) lamp(x, 440, 6, '#ffe94a', false);
            lamp(185, 605, 7, '#ff5a3a', lives === 3 && blink % 4 < 2);
            for (const b of bumpers) {
                const on = b.t > 0;
                disc(g, b.x + 7, b.y + 6, 27, 'rgba(0,0,0,.45)');
                cyl(g, b.x, b.y, 17, 14, '#8a90b0', '#c8cee4');
                cyl(g, b.x, b.y, 27, 7 + (on ? 3 : 0), '#b8bcd0', on ? '#fff6a0' : '#f4f2ea');
                disc(g, b.x, b.y, 17, on ? '#ff6a2a' : '#c01838', on ? 25 : 22);
                disc(g, b.x, b.y, 7, on ? '#fff' : '#ffd23a', on ? 25 : 22, '#fff');
            }
            for (const t of drops) t.down ? disc(g, t.x, t.y, 5, '#000') : wall(g, t.x, t.y - 10, t.x, t.y + 10, 18, '#e0a000', '#fff27a');
            for (const t of stands) { wall(g, t.x + 4, t.y - 10, t.x - 4, t.y + 10, 16, t.on ? '#2aaa3a' : '#a0122c', t.on ? '#9aff9a' : '#ff8a9a'); lamp(t.x - 20, t.y, 5, '#5aff6a', t.on); }
            wall(g, 44, 190, 80, 190, 3);
            const sh = 3 + Math.abs(Math.cos(spin)) * 16;
            poly(g, [P(48, 190, 14 - sh / 2), P(76, 190, 14 - sh / 2), P(76, 190, 14 + sh / 2), P(48, 190, 14 + sh / 2)], Math.cos(spin) > 0 ? '#ffe94a' : '#ff2fa0', '#fff');
            for (const [x, y] of posts) { cyl(g, x, y, 7, 14, '#9aa0b8', '#f4f6ff'); disc(g, x, y, 3, '#e0261a', 14); }
            for (const f of flips) {
                const tx = f.x + 66 * Math.cos(f.a), ty = f.y + 66 * Math.sin(f.a), nx = -Math.sin(f.a), ny = Math.cos(f.a);
                for (let z = 0; z <= 12; z += 2) {
                    const col = z === 12 ? '#f4f6ff' : z > 6 ? '#e0261a' : '#70081c';
                    poly(g, [P(f.x + nx * 9, f.y + ny * 9, z), P(tx + nx * 5, ty + ny * 5, z), P(tx - nx * 5, ty - ny * 5, z), P(f.x - nx * 9, f.y - ny * 9, z)], col);
                    disc(g, f.x, f.y, 9, col, z); disc(g, tx, ty, 5, col, z);
                }
                disc(g, f.x, f.y, 4, '#8a90b0', 13);
            }
            for (let i = 0; i < 4; i++) disc(g, 371, 620 + charge * 14 - i * (4 - charge * 2), 9 - i % 2 * 3, i % 2 ? '#555c78' : '#e8ecff');
            if (lives && ramp < 0 && held <= 0) sphereAt(ball.x, ball.y, 0);
            g.drawImage(over, 0, 0);
            if (lives && ramp >= 0) sphereAt(ball.x, ball.y, liftAt(ramp));
            panel();
        }

        function press(k, down) {
            if (k === 'go') { if (down) holding = true; else { if (holding && lives && inLane()) { ball.vy = -(1000 + charge * 350); beep(220, .2); } holding = false; charge = 0; } }
            else keys[k] = down;
        }
        const map = { KeyZ: 'l', ArrowLeft: 'l', ShiftLeft: 'l', Slash: 'r', IntlRo: 'r', ArrowRight: 'r', ShiftRight: 'r', Space: 'go', ArrowDown: 'go' };
        const win = el.closest('.window');
        const front = () => [...document.querySelectorAll('#windows-area .window')].every(w => w === win || !w.getClientRects().length || +w.style.zIndex <= +win.style.zIndex);
        function onKey(e) {
            if (!el.isConnected) return;
            const down = e.type === 'keydown';
            if (down && (!front() || !win.getClientRects().length || /INPUT|TEXTAREA/.test(e.target.tagName))) return;
            if (down && e.code === 'Enter') reset();
            const k = map[e.code];
            if (k) { e.preventDefault(); press(k, down); }
        }
        addEventListener('keydown', onKey); addEventListener('keyup', onKey);
        // mouse: metade esquerda/direita = palhetas; no corredor = lançador
        let mouse = null;
        cv.onpointerdown = e => {
            if (!lives) return reset();
            const b = cv.getBoundingClientRect(), side = Math.min(b.width, b.height), x = (e.clientX - b.left - (b.width - side) / 2) / side * 640 / 400;
            mouse = inLane() ? 'go' : x < .5 ? 'l' : 'r';
            cv.setPointerCapture(e.pointerId); press(mouse, true);
        };
        cv.onpointerup = cv.onpointercancel = () => { if (mouse) press(mouse, false); mouse = null; };

        reset();
        requestAnimationFrame(function frame(now) {
            if (!el.isConnected) { removeEventListener('keydown', onKey); removeEventListener('keyup', onKey); audio?.close(); return; }
            const dt = Math.min(.033, (now - last) / 1000 || 0);
            last = now;
            bumpers.forEach(b => b.t -= dt);
            if (win.getClientRects().length) { for (let i = 0; i < 8; i++) step(dt / 8); draw(); }
            requestAnimationFrame(frame);
        });
    };
})();
