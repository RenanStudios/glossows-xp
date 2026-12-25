/* Busca no menu Iniciar (apps e arquivos salvos) e Alt+Tab */
(() => {
    const menu = document.getElementById('start-menu');
    const desktop = document.getElementById('desktop');
    const area = document.getElementById('windows-area');
    const read = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } };
    const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const el = (tag, cls, text) => Object.assign(document.createElement(tag), { className: cls, textContent: text || '' });

    /* ---------- Busca ---------- */
    const box = el('div', 'sm-search');
    box.innerHTML = '<i class="fas fa-magnifying-glass"></i><input type="search" placeholder="Buscar apps e arquivos" aria-label="Buscar apps e arquivos" autocomplete="off">';
    const results = el('div', 'sm-results');
    menu.firstElementChild.after(box, results);
    const input = box.querySelector('input');
    let found = [], cursor = 0;

    function openFile(name, store, file) {
        const image = store === 'glossows_images';
        openApp(image ? 'paint' : 'notepad');
        const win = area.lastElementChild;
        if (!image) {
            const ta = win.querySelector('.np-textarea');
            ta.value = file.text;
            npSetFile(ta, name);
            npUpdateStatus(ta.id.replace('np-ta-', ''));
            return;
        }
        const img = new Image();
        img.onload = () => setTimeout(() => {
            win.querySelector('canvas[id^="cvs-"]').getContext('2d').drawImage(img, 0, 0);
            win.dataset.file = name;
        }, 250);
        img.src = file.data;
    }

    // 0 = começa com o texto, 1 = alguma palavra começa, 2 = contém
    const score = (name, q) => {
        const n = plain(name);
        return n.startsWith(q) ? 0 : n.split(/[\s_.-]+/).some(w => w.startsWith(q)) ? 1 : n.includes(q) ? 2 : -1;
    };

    function search() {
        const q = plain(input.value.trim());
        menu.classList.toggle('searching', !!q);
        results.replaceChildren();
        found = [];
        cursor = 0;
        if (!q) return;
        // só entram os apps instalados, ou seja, os que têm ícone na área de trabalho
        const installed = [...desktop.querySelectorAll('.icon')].map(i => apps.find(a => a.id === i.dataset.app)).filter(Boolean);
        const appHits = installed.map(a => ({ name: a.name, icon: a.icon, info: 'Aplicativo', score: score(a.name, q), run: () => openApp(a.id) }));
        const fileHits = ['glossows_files', 'glossows_images'].flatMap(store => Object.entries(read(store))
            .filter(([, f]) => !f.trash)
            .map(([name, f]) => ({
                name, score: score(name, q), run: () => openFile(name, store, f),
                icon: store === 'glossows_images' ? 'fa-image' : 'fa-file-lines',
                info: f.folder ? 'Arquivo em ' + f.folder : 'Arquivo'
            })));
        found = [...appHits, ...fileHits].filter(r => r.score >= 0).sort((a, b) => a.score - b.score).slice(0, 8);
        found.forEach((r, i) => {
            const row = el('button', 'sm-hit');
            row.type = 'button';
            row.append(el('i', 'fas ' + r.icon), el('span', '', r.name), el('small', '', r.info));
            row.onclick = () => run(i);
            results.append(row);
        });
        if (!found.length) results.append(el('p', '', 'Nada encontrado. Tente outro nome.'));
        mark();
    }
    const mark = () => results.querySelectorAll('.sm-hit').forEach((r, i) => r.classList.toggle('on', i === cursor));
    function run(i) {
        const hit = found[i];
        if (!hit) return;
        menu.classList.remove('open');
        hit.run();
    }

    input.oninput = search;
    input.onkeydown = e => {
        if (e.altKey) return;
        e.stopPropagation();
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            cursor = (cursor + (e.key === 'ArrowDown' ? 1 : found.length - 1)) % (found.length || 1);
            mark();
        } else if (e.key === 'Enter') run(cursor);
        else if (e.key === 'Escape') menu.classList.remove('open');
    };

    // ao abrir o menu, começa vazio e com o cursor na busca (no toque não, para o teclado não saltar)
    let wasOpen = false;
    new MutationObserver(() => {
        const open = menu.classList.contains('open');
        if (open === wasOpen) return;
        wasOpen = open;
        if (!open) return input.blur();
        input.value = '';
        search();
        if (matchMedia('(pointer: fine)').matches) setTimeout(() => input.focus(), 60);
    }).observe(menu, { attributes: true, attributeFilter: ['class'] });

    /* ---------- Alt+Tab ---------- */
    let switcher = null, ids = [], pos = 0;

    function close(confirm) {
        if (!switcher) return;
        switcher.remove();
        switcher = null;
        if (confirm) windowState[ids[pos]]?.taskIcon.click();
    }
    function highlight() {
        [...switcher.firstChild.children].forEach((c, i) => c.classList.toggle('on', i === pos));
        switcher.querySelector('p').textContent = windowState[ids[pos]].app.name;
    }
    function show() {
        const z = id => +document.getElementById(id).style.zIndex;
        ids = Object.keys(windowState).filter(id => document.getElementById(id))
            .sort((a, b) => windowState[a].minimized - windowState[b].minimized || z(b) - z(a));
        if (!ids.length) return false;
        switcher = el('div', 'alt-tab');
        const row = el('div', 'alt-row');
        ids.forEach((id, i) => {
            const card = el('button', 'alt-card');
            card.type = 'button';
            card.title = windowState[id].app.name;
            card.append(el('i', 'fas ' + windowState[id].app.icon));
            card.onclick = () => { pos = i; close(true); };
            row.append(card);
        });
        switcher.append(row, el('p', ''));
        document.body.append(switcher);
        pos = 0;
        return true;
    }

    // Alt+Q é a alternativa: o computador costuma ficar com o Alt+Tab para ele
    window.addEventListener('keydown', e => {
        if (switcher && e.key === 'Escape') return close(false);
        if (!e.altKey || e.ctrlKey || (e.code !== 'Tab' && e.code !== 'KeyQ')) return;
        e.preventDefault();
        e.stopPropagation();
        if (!switcher && !show()) return;
        pos = (pos + (e.shiftKey ? ids.length - 1 : 1)) % ids.length;
        highlight();
    }, true);
    window.addEventListener('keyup', e => {
        if (!switcher || e.key !== 'Alt') return;
        e.preventDefault();
        close(true);
    }, true);
    window.addEventListener('blur', () => close(false));
})();
