/* Sons, Jogo da Velha, ícones arrastáveis e menu da área de trabalho */
(() => {
    const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
    const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

    /* ---------- Sons ---------- */
    let ac, muted = read('glossows_muted', false);
    function tone(freq, dur, type = 'sine', vol = 0.06, delay = 0, end = freq) {
        if (muted) return;
        ac = ac || new (window.AudioContext || window.webkitAudioContext)();
        if (ac.state === 'suspended') ac.resume();
        const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + delay;
        o.type = type;
        o.frequency.setValueAtTime(freq, t);
        o.frequency.exponentialRampToValueAtTime(end, t + dur);
        g.gain.setValueAtTime(vol, t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g).connect(ac.destination);
        o.start(t);
        o.stop(t + dur);
    }
    // o navegador só libera áudio após um gesto: o som de início toca no primeiro toque
    document.addEventListener('pointerdown', () =>
        [392, 523, 659, 784].forEach((f, i) => tone(f, 0.55, 'triangle', 0.05, i * 0.13)), { once: true, capture: true });
    document.addEventListener('pointerdown', e => {
        if (e.target.closest('button, .start-item, .taskbar-app, .icon, .win-btn, #start-btn, .ttt-cell'))
            tone(1800, 0.035, 'square', 0.025, 0, 900);
    }, true);
    document.addEventListener('keydown', e => {
        if (!e.repeat && e.target.matches('textarea, input')) tone(1100 + Math.random() * 300, 0.025, 'square', 0.015, 0, 500);
    }, true);
    const openOrig = window.openApp, closeOrig = window.closeWindow;
    window.openApp = id => { openOrig(id); tone(330, 0.16, 'sine', 0.07, 0, 760); };
    window.closeWindow = id => { closeOrig(id); tone(620, 0.16, 'sine', 0.07, 0, 250); };

    /* ---------- Jogo da Velha: dificuldade e placar ---------- */
    let level = read('glossows_ttt_level', 'medio');
    const score = read('glossows_ttt_score', { X: 0, O: 0, E: 0 });
    const scoreText = () => `Você ${score.X}  |  PC ${score.O}  |  Empates ${score.E}`;
    const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    const winner = b => { const l = lines.find(([x,y,z]) => b[x] && b[x] === b[y] && b[x] === b[z]); return l ? b[l[0]] : null; };
    function minimax(b, p) {
        const w = winner(b);
        if (w) return { v: w === 'O' ? 1 : -1 };
        let best = null;
        b.forEach((c, i) => {
            if (c) return;
            b[i] = p;
            const v = minimax(b, p === 'O' ? 'X' : 'O').v;
            b[i] = null;
            if (!best || (p === 'O' ? v > best.v : v < best.v)) best = { v, i };
        });
        return best || { v: 0 };
    }
    const endOrig = window.endTTT;
    window.endTTT = winId => {
        const done = endOrig(winId);
        if (done) {
            score[winner(tttGames[winId].board) || 'E']++;
            write('glossows_ttt_score', score);
            document.querySelectorAll('.ttt-score').forEach(el => el.textContent = scoreText());
        }
        return done;
    };
    window.tttAI = winId => {
        const game = tttGames[winId];
        const grid = document.getElementById(`ttt-grid-${winId}`);
        if (!game || game.over || !grid || game.turn !== 'O') return;
        const free = game.board.map((v, i) => v ? null : i).filter(v => v !== null);
        const random = free[Math.floor(Math.random() * free.length)];
        const move = level === 'dificil' ? minimax(game.board, 'O').i
            : level === 'facil' ? random
            : findWinningMove(game.board, 'O') ?? findWinningMove(game.board, 'X') ?? random;
        game.board[move] = 'O';
        const cell = grid.querySelectorAll('.ttt-cell')[move];
        cell.innerText = 'O';
        cell.classList.add('ttt-o');
        if (window.endTTT(winId)) return;
        game.turn = 'X';
        document.getElementById(`ttt-msg-${winId}`).innerText = 'Sua vez (X)';
    };
    new MutationObserver(muts => muts.forEach(m => m.addedNodes.forEach(win => {
        const grid = win.querySelector?.('.ttt-grid');
        if (!grid) return;
        grid.parentElement.classList.add('ttt-board-wrap');
        win.style.height = Math.min(520, innerHeight - 60) + 'px'; // cabe placar e dificuldade
        grid.insertAdjacentHTML('afterend', `<div class="ttt-score">${scoreText()}</div>
            <select class="ttt-level" aria-label="Dificuldade"><option value="facil">Fácil</option><option value="medio">Médio</option><option value="dificil">Difícil</option></select>`);
        const select = grid.parentElement.querySelector('.ttt-level');
        select.value = level;
        select.onchange = () => { level = select.value; write('glossows_ttt_level', level); };
    }))).observe(document.getElementById('windows-area'), { childList: true });

    /* ---------- Ícones arrastáveis e menu do botão direito ---------- */
    const desktop = document.getElementById('desktop');
    const icons = () => [...desktop.querySelectorAll('.icon')];
    const name = el => el.textContent.trim();
    const shown = () => icons().filter(el => el.style.display !== 'none');
    const current = () => Object.fromEntries(shown().map(el => [name(el), [el.offsetLeft, el.offsetTop]]));
    const PAD = 8;
    let cellW = 0, cellH = 0;
    // Grade: cada ícone ocupa uma célula; quem não tem lugar salvo vai para a primeira livre
    function layout() {
        const list = shown();
        if (drag || !list.length || !list[0].offsetWidth) return;
        desktop.style.position = 'relative';
        cellW = Math.max(...list.map(el => el.offsetWidth)) + 8;
        cellH = Math.max(...list.map(el => el.offsetHeight)) + 8;
        const height = innerHeight - (document.getElementById('taskbar')?.offsetHeight || 0);
        const rows = Math.max(1, Math.floor((height - PAD) / cellH));
        const cols = Math.max(1, Math.floor((desktop.clientWidth - PAD) / cellW));
        const saved = read('glossows_icons', {}), used = new Set(), pending = [];
        const put = (el, c, r) => {
            used.add(c + ',' + r);
            Object.assign(el.style, { position: 'absolute', margin: '0', left: PAD + c * cellW + 'px', top: PAD + r * cellH + 'px' });
        };
        list.forEach(el => {
            const p = saved[name(el)];
            const c = p && Math.max(0, Math.min(cols - 1, Math.round((p[0] - PAD) / cellW)));
            const r = p && Math.max(0, Math.min(rows - 1, Math.round((p[1] - PAD) / cellH)));
            p && !used.has(c + ',' + r) ? put(el, c, r) : pending.push(el);
        });
        let i = 0;
        pending.forEach(el => {
            while (used.has(Math.floor(i / rows) + ',' + i % rows)) i++;
            put(el, Math.floor(i / rows), i % rows);
        });
        watcher.takeRecords();
    }
    function arrange() {
        write('glossows_icons', {});
        layout();
    }
    // Solta na célula mais próxima; se estiver ocupada, os dois trocam de lugar
    function drop({ el, left, top }) {
        const cell = (x, y) => Math.round((x - PAD) / cellW) + ',' + Math.round((y - PAD) / cellH);
        const target = cell(el.offsetLeft, el.offsetTop);
        const other = shown().find(o => o !== el && cell(o.offsetLeft, o.offsetTop) === target);
        const positions = current();
        if (other) positions[name(other)] = [left, top];
        write('glossows_icons', positions);
    }
    let drag = null, dragged = false;
    desktop.addEventListener('pointerdown', e => {
        const el = e.target.closest('.icon');
        dragged = false;
        if (el && e.button === 0) drag = { el, x: e.clientX, y: e.clientY };
    });
    window.addEventListener('pointermove', e => {
        if (!drag) return;
        const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
        if (!dragged) {
            if (Math.hypot(dx, dy) < 6) return;
            dragged = true;
            drag.left = drag.el.offsetLeft;
            drag.top = drag.el.offsetTop;
        }
        drag.el.style.left = Math.max(0, Math.min(drag.left + dx, desktop.clientWidth - drag.el.offsetWidth)) + 'px';
        drag.el.style.top = Math.max(0, Math.min(drag.top + dy, desktop.clientHeight - drag.el.offsetHeight)) + 'px';
    });
    window.addEventListener('pointerup', () => {
        const done = drag;
        drag = null;
        if (done && dragged) { drop(done); layout(); }
    });
    desktop.addEventListener('click', e => { if (dragged) { e.stopPropagation(); dragged = false; } }, true);
    // refaz a grade ao instalar/desinstalar apps e ao mudar o tamanho da tela
    const watcher = new MutationObserver(layout);
    watcher.observe(desktop, { childList: true, subtree: true, attributes: true, attributeFilter: ['style'] });
    new ResizeObserver(layout).observe(desktop);
    window.addEventListener('resize', layout);
    window.addEventListener('load', layout);

    let menu;
    const closeMenu = () => menu?.remove();
    desktop.addEventListener('contextmenu', e => {
        e.preventDefault();
        closeMenu();
        menu = document.createElement('div');
        menu.className = 'desk-menu';
        [['Organizar ícones', arrange],
         ['Próximo papel de parede', () => selectWallpaper((wallpaperIndex + 1) % wallpapers.length)],
         ['Abrir Arquivos', () => openApp('filemanager')],
         [muted ? 'Ativar sons do sistema' : 'Desativar sons do sistema', () => { muted = !muted; write('glossows_muted', muted); }]
        ].forEach(([label, action]) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.textContent = label;
            b.onclick = () => { closeMenu(); action(); };
            menu.appendChild(b);
        });
        document.body.appendChild(menu);
        menu.style.left = Math.min(e.clientX, innerWidth - menu.offsetWidth - 4) + 'px';
        menu.style.top = Math.min(e.clientY, innerHeight - menu.offsetHeight - 4) + 'px';
    });
    document.addEventListener('pointerdown', e => { if (!e.target.closest('.desk-menu')) closeMenu(); });
})();

/* Redimensionar pelas bordas e encaixar nas laterais */
(() => {
    const area = document.getElementById('windows-area');

    new MutationObserver(muts => muts.forEach(m => m.addedNodes.forEach(win => {
        if (!win.classList?.contains('window')) return;
        ['r', 'b', 'rb'].forEach(dir => {
            const h = document.createElement('div');
            h.className = 'rz rz-' + dir;
            h.addEventListener('pointerdown', e => {
                if (e.button !== 0 || win.dataset.maximized === 'true') return;
                e.preventDefault();
                h.setPointerCapture(e.pointerId);
                const x = e.clientX, y = e.clientY, w = win.offsetWidth, ht = win.offsetHeight;
                delete win.dataset.snap;
                h.onpointermove = ev => {
                    if (dir !== 'b') win.style.width = Math.max(220, w + ev.clientX - x) + 'px';
                    if (dir !== 'r') win.style.height = Math.max(160, ht + ev.clientY - y) + 'px';
                };
                h.onlostpointercapture = () => h.onpointermove = null;
            });
            win.appendChild(h);
        });
    }))).observe(area, { childList: true });

    let drag = null;
    document.addEventListener('mousedown', e => {
        const bar = e.target.closest('.window > .title-bar');
        if (bar && e.button === 0 && !e.target.closest('.window-controls'))
            drag = { win: bar.parentElement, x: e.clientX, y: e.clientY, moved: false };
    }, true);

    document.addEventListener('mousemove', e => {
        if (!drag || drag.moved || Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 6) return;
        drag.moved = true;
        const win = drag.win;
        if (win.dataset.snap) { // ao puxar uma janela encaixada, volta o tamanho anterior
            const [w, h] = JSON.parse(win.dataset.snap);
            win.style.width = w;
            win.style.height = h;
            delete win.dataset.snap;
        }
    });

    document.addEventListener('mouseup', e => {
        const d = drag;
        drag = null;
        if (!d?.moved || d.win.dataset.maximized === 'true') return;
        const left = e.clientX <= 8, right = e.clientX >= innerWidth - 8;
        if (left || right) {
            d.win.dataset.snap = JSON.stringify([d.win.style.width, d.win.style.height]);
            const taskbar = document.getElementById('taskbar').offsetHeight;
            Object.assign(d.win.style, {
                top: '0', left: left ? '0' : '50%',
                width: '50%', height: (innerHeight - taskbar) + 'px'
            });
        } else if (e.clientY <= 8) {
            maximizeWindow(d.win.id);
        }
    });
})();

/* Login, Paint no sistema, jogos proporcionais à janela */
(() => {
    const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
    const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
    const area = document.getElementById('windows-area');

    /* ---------- Conta e login (senha apenas estética, não protege dados) ---------- */
    const user = () => read('glossows_user', { name: 'Usuário', photo: '', pass: '' });
    const hash = t => [...t].reduce((h, c) => Math.imul(h ^ c.codePointAt(0), 16777619) >>> 0, 2166136261).toString(16);
    function screen(html) {
        document.querySelector('.login-screen')?.remove();
        const el = document.createElement('div');
        el.className = 'login-screen';
        el.innerHTML = `<form class="login-card"><img class="login-photo" alt="">${html}</form>`;
        const img = el.querySelector('img');
        img.src = user().photo || 'img/os_logo.png';
        document.body.appendChild(el);
        return el;
    }
    function login() {
        const u = user();
        const el = screen(`<strong class="login-name"></strong>
            ${u.pass ? '<input type="password" name="pass" placeholder="Senha" autocomplete="off">' : ''}
            <button>Entrar</button><small class="login-error"></small>`);
        el.querySelector('.login-name').textContent = u.name;
        el.querySelector('form').onsubmit = e => {
            e.preventDefault();
            if (u.pass && hash(e.target.pass.value) !== u.pass) {
                el.querySelector('.login-error').textContent = 'Senha incorreta.';
                return;
            }
            el.remove();
        };
    }
    function account() {
        const u = user();
        let photo = u.photo;
        const el = screen(`<label>Nome<input name="nome" maxlength="24"></label>
            <label>Foto<input name="foto" type="file" accept="image/*"></label>
            <label>Nova senha<input name="pass" type="password" placeholder="${u.pass ? 'Em branco mantém' : 'Opcional'}"></label>
            ${u.pass ? '<label class="login-row"><input type="checkbox" name="remover"> Remover senha</label>' : ''}
            <button>Salvar</button><button type="button" class="login-cancel">Cancelar</button>`);
        const form = el.querySelector('form');
        form.nome.value = u.name;
        form.foto.onchange = () => {
            const file = form.foto.files[0];
            if (!file) return;
            const img = new Image();
            img.onload = () => {
                const c = document.createElement('canvas'), side = Math.min(img.width, img.height);
                c.width = c.height = 96;
                c.getContext('2d').drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, 96, 96);
                photo = el.querySelector('.login-photo').src = c.toDataURL('image/jpeg', 0.85);
                URL.revokeObjectURL(img.src);
            };
            img.src = URL.createObjectURL(file);
        };
        el.querySelector('.login-cancel').onclick = () => el.remove();
        form.onsubmit = e => {
            e.preventDefault();
            const pass = form.remover?.checked ? '' : form.pass.value ? hash(form.pass.value) : u.pass;
            write('glossows_user', { name: form.nome.value.trim() || 'Usuário', photo, pass });
            el.remove();
        };
    }
    [['fa-user', 'Conta de usuário', account], ['fa-sign-out-alt', 'Sair da conta', login]].forEach(([icon, label, action]) => {
        const item = document.createElement('div');
        item.className = 'start-item';
        item.innerHTML = `<i class="fas ${icon} text-blue-600"></i> ${label}`;
        item.onclick = () => { toggleStartMenu(); action(); };
        const restart = document.querySelector('#start-menu [onclick="location.reload()"]');
        restart.parentElement.insertBefore(item, restart);
    });
    login(); // fica por baixo da tela de bloqueio

    /* ---------- Paint: salvar no sistema e abrir pelos Arquivos ---------- */
    const images = () => read('glossows_images', {});
    const rowsOrig = window.fsRows;
    window.fsRows = () => rowsOrig().concat(Object.entries(images()).map(([name, f]) => ({
        name: fsEsc(name), note: true, date: f.date, type: 'Imagem PNG',
        size: Math.max(1, Math.round(f.data.length * 0.75 / 1024)) + ' KB',
        icon: 'img', color: '#F3E8FF', stroke: '#C084FC', selected: false
    })));
    function savePainting(win) {
        const canvas = win.querySelector('canvas[id^="cvs-"]');
        let name = (prompt('Nome do desenho:', win.dataset.file || 'desenho.png') || '').trim();
        if (!name) return;
        if (!name.toLowerCase().endsWith('.png')) name += '.png';
        const all = images();
        if (all[name] && name !== win.dataset.file && !confirm('Substituir "' + name + '"?')) return;
        all[name] = { ...all[name], trash: false, data: canvas.toDataURL('image/png'), date: new Date().toLocaleDateString('pt-BR') };
        if (!write('glossows_images', all)) return _showToast('Sem espaço para salvar.', 'error');
        win.dataset.file = name;
        _showToast('Desenho salvo!', 'success');
    }
    const imageRow = e => {
        const row = e.target.closest('[data-note]');
        return row && images()[row.dataset.note] ? row : null;
    };
    window.addEventListener('dblclick', e => {
        const row = imageRow(e);
        if (!row) return;
        e.stopPropagation();
        openApp('paint');
        const win = area.lastElementChild;
        const img = new Image();
        img.onload = () => setTimeout(() => {
            const canvas = win.querySelector('canvas[id^="cvs-"]');
            canvas.getContext('2d').drawImage(img, 0, 0);
            win.dataset.file = row.dataset.note;
        }, 250);
        img.src = images()[row.dataset.note].data;
    }, true);
    window.addEventListener('contextmenu', e => {
        const row = imageRow(e);
        if (!row) return;
        e.preventDefault();
        e.stopPropagation();
        if (!confirm('Excluir "' + row.dataset.note + '"?')) return;
        const all = images();
        delete all[row.dataset.note];
        if (write('glossows_images', all)) row.remove();
    }, true);

    /* ---------- Janelas novas ---------- */
    const fixed = ['calc', 'snake', 'ttt', 'tetris', 'mines', 'breakout', 'glosspong', 'glossybird', 'lou'];
    new MutationObserver(muts => muts.forEach(m => m.addedNodes.forEach(win => {
        if (!win.classList?.contains('window')) return;
        const app = windowState[win.id]?.app?.id;
        win.dataset.app = app;
        const menu = win.querySelector('.paint-menu');
        if (menu) {
            const save = document.createElement('span');
            save.className = 'px-1 cursor-pointer hover:bg-blue-800 hover:text-white';
            save.textContent = 'Salvar no sistema';
            save.onclick = () => savePainting(win);
            menu.appendChild(save);
        }
        if (!fixed.includes(app)) return;
        setTimeout(() => { // guarda o tamanho natural e amplia ou reduz junto com a janela
            const content = win.querySelector('.window-content');
            const root = content?.querySelector(':scope > :not(style)');
            const w = content?.clientWidth, h = Math.max(content?.clientHeight, root?.scrollHeight);
            if (!root || !w || !h) return;
            new ResizeObserver(() => {
                if (!content.clientWidth) return; // minimizada
                const zoom = Math.min(content.clientWidth / w, content.clientHeight / h);
                const same = Math.abs(zoom - 1) < 0.02;
                Object.assign(root.style, same ? { width: '', height: '', zoom: '', margin: '' }
                    : { width: w + 'px', height: h + 'px', zoom, margin: '0 auto' });
                content.style.background = same ? '' : '#111';
            }).observe(content);
        }, 300);
    }))).observe(area, { childList: true });
})();

/* Gerenciador de arquivos real: pastas, renomear, mover e Lixeira */
(() => {
    const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
    const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { _showToast('Não foi possível salvar.', 'error'); return false; } };
    const STORES = ['glossows_files', 'glossows_images'];
    const area = document.getElementById('windows-area');
    const folders = () => read('glossows_folders', []); // caminhos como "Escola/Provas"
    const base = path => path.split('/').pop();
    const parent = path => path.split('/').slice(0, -1).join('/');
    const files = () => STORES.flatMap(store => Object.entries(read(store, {})).map(([name, f]) => ({ ...f, name, store })));
    function change(store, edit) {
        const all = read(store, {});
        edit(all);
        return write(store, all);
    }

    function open(file) {
        const image = file.store === 'glossows_images';
        openApp(image ? 'paint' : 'notepad');
        const win = area.lastElementChild;
        if (!image) {
            const ta = win.querySelector('.np-textarea');
            ta.value = file.text;
            npSetFile(ta, file.name);
            npUpdateStatus(ta.id.replace('np-ta-', ''));
            return;
        }
        const img = new Image();
        img.onload = () => setTimeout(() => {
            win.querySelector('canvas[id^="cvs-"]').getContext('2d').drawImage(img, 0, 0);
            win.dataset.file = file.name;
        }, 250);
        img.src = file.data;
    }

    function mount(win) {
        const content = win.querySelector('.window-content');
        let here = '', trash = false, picked = null; // picked: { folder } ou { file, store }
        win.style.width = '600px';
        win.style.height = '400px';
        content.innerHTML = '<div class="fx"><div class="fx-bar"></div><div class="fx-list"></div><div class="fx-status"></div></div>';
        const [bar, list, status] = content.firstElementChild.children;

        const button = (label, action, enabled = true) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.textContent = label;
            b.disabled = !enabled;
            b.onclick = () => { action(); render(); };
            bar.appendChild(b);
        };
        const selectedFile = () => picked?.file && files().find(f => f.name === picked.file && f.store === picked.store);

        function newFolder() {
            const name = (prompt('Nome da pasta:', 'Nova pasta') || '').trim().replaceAll('/', '-');
            if (!name) return;
            const path = here ? here + '/' + name : name;
            if (folders().includes(path)) return _showToast('Essa pasta já existe.', 'error');
            write('glossows_folders', [...folders(), path]);
        }
        function rename() {
            const old = picked.folder ? base(picked.folder) : picked.file;
            const name = (prompt('Novo nome:', old) || '').trim().replaceAll('/', '-');
            if (!name || name === old) return;
            if (picked.folder) {
                const from = picked.folder, to = here ? here + '/' + name : name;
                if (folders().includes(to)) return _showToast('Essa pasta já existe.', 'error');
                const move = p => p === from || p?.startsWith(from + '/') ? to + p.slice(from.length) : p;
                write('glossows_folders', folders().map(move));
                STORES.forEach(s => change(s, all => Object.values(all).forEach(f => f.folder = move(f.folder))));
            } else {
                const ext = old.slice(old.lastIndexOf('.'));
                const full = name.toLowerCase().endsWith(ext.toLowerCase()) ? name : name + ext;
                change(picked.store, all => {
                    if (Object.hasOwn(all, full)) return _showToast('Já existe um arquivo com esse nome.', 'error');
                    all[full] = all[old];
                    delete all[old];
                });
            }
            picked = null;
        }
        function discard() {
            if (picked.file) change(picked.store, all => all[picked.file].trash = true);
            else {
                const from = picked.folder;
                if (!confirm(`Apagar a pasta "${base(from)}"? Os arquivos dela vão para a Lixeira.`)) return;
                const inside = p => p === from || p?.startsWith(from + '/');
                STORES.forEach(s => change(s, all => Object.values(all).forEach(f => { if (inside(f.folder)) f.trash = true; })));
                write('glossows_folders', folders().filter(p => !inside(p)));
            }
            picked = null;
        }
        function destroy(list) {
            if (!list.length || !confirm('Excluir definitivamente? Não dá para desfazer.')) return;
            list.forEach(f => change(f.store, all => delete all[f.name]));
            picked = null;
        }
        function moveSelect() {
            const select = document.createElement('select');
            select.innerHTML = '<option>Mover para...</option>';
            ['', ...folders()].forEach(p => select.add(new Option(p || 'Início', p)));
            select.disabled = !picked?.file;
            select.onchange = () => {
                change(picked.store, all => all[picked.file].folder = select.value);
                picked = null;
                render();
            };
            bar.appendChild(select);
        }
        function row(icon, label, info, target, activate) {
            const el = document.createElement('div');
            const on = picked && picked.file === target.file && picked.store === target.store && picked.folder === target.folder;
            el.className = 'fx-row' + (on ? ' on' : '');
            el.innerHTML = `<i class="fas ${icon}"></i><span></span><small></small>`;
            el.children[1].textContent = label;
            el.children[2].textContent = info;
            el.onclick = () => {
                picked = target;
                list.querySelectorAll('.fx-row').forEach(r => r.classList.remove('on'));
                el.classList.add('on');
                toolbar();
            };
            el.ondblclick = () => { activate?.(); render(); };
            list.appendChild(el);
        }
        function toolbar() {
            bar.innerHTML = '';
            if (trash) {
                button('Início', () => { trash = false; picked = null; });
                button('Restaurar', () => {
                    change(picked.store, all => {
                        const f = all[picked.file];
                        delete f.trash;
                        if (!folders().includes(f.folder)) f.folder = '';
                    });
                    picked = null;
                }, !!selectedFile());
                button('Excluir', () => destroy([selectedFile()]), !!selectedFile());
                button('Esvaziar Lixeira', () => destroy(files().filter(f => f.trash)));
                return;
            }
            button('Voltar', () => { here = parent(here); picked = null; }, !!here);
            button('Nova pasta', newFolder);
            button('Renomear', rename, !!picked);
            button('Apagar', discard, !!picked);
            moveSelect();
            button('Lixeira', () => { trash = true; picked = null; });
        }
        function render() {
            if (here && !folders().includes(here)) here = '';
            list.innerHTML = '';
            const shown = files().filter(f => trash ? f.trash : !f.trash && (f.folder || '') === here);
            if (!trash) folders().filter(p => parent(p) === here).forEach(p =>
                row('fa-folder', base(p), 'Pasta', { folder: p }, () => { here = p; picked = null; }));
            shown.forEach(f => row(f.store === 'glossows_images' ? 'fa-image' : 'fa-file-lines', f.name, f.date,
                { file: f.name, store: f.store }, trash ? null : () => open(f)));
            const count = list.children.length;
            if (!count) list.textContent = trash ? 'A Lixeira está vazia.' : 'Pasta vazia. Salve uma nota ou um desenho, ou crie uma pasta.';
            status.textContent = `${trash ? 'Lixeira' : 'Início' + (here ? '/' + here : '')}: ${count} ${count === 1 ? 'item' : 'itens'}`;
            toolbar();
        }
        win.addEventListener('pointerenter', render); // mostra o que foi salvo em outra janela
        render();
    }

    new MutationObserver(muts => muts.forEach(m => m.addedNodes.forEach(win => {
        if (win.classList?.contains('window') && windowState[win.id]?.app?.id === 'filemanager') mount(win);
    }))).observe(area, { childList: true });
})();
