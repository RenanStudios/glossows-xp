/* Gerenciador de Tarefas: janelas abertas, Finalizar tarefa e CPU/memória (valores simulados) */
(() => {
    const ID = 'taskmgr';
    const app = { id: ID, name: 'Gerenciador de Tarefas', icon: 'fa-gauge-high', color: 'text-lime-300' };
    apps.push(app);

    const desktop = document.getElementById('desktop');
    const icon = document.createElement('div');
    icon.className = 'icon';
    icon.dataset.app = ID;
    icon.innerHTML = `<div class="icon-img"><i class="fas ${app.icon} ${app.color}"></i></div><div class="text-xs font-semibold drop-shadow-md">${app.name}</div>`;
    icon.onclick = () => openApp(ID);
    desktop.appendChild(icon);

    // "consumo" estável por app: os pesados gastam mais
    const heavy = { paint: 64, music: 48, glossplay: 96, doogly: 88, tetris: 40, breakout: 42, glosspong: 44, glossybird: 46, hub: 52 };
    const memOf = id => heavy[id] || 14 + [...id].reduce((s, c) => s + c.charCodeAt(0), 0) % 18;
    const TOTAL = 512, SYSTEM = 118, POINTS = 30;

    function mount(win) {
        const el = win.querySelector('.window-content');
        const screen = (key, label) => `<figure class="tm-scope"><div><canvas data-g="${key}"></canvas></div>
            <figcaption><span>${label}</span><output data-o="${key}">0</output></figcaption></figure>`;
        el.innerHTML = `<div class="tm">
            <div class="tm-scopes">${screen('cpu', 'CPU')}${screen('mem', 'Memória')}</div>
            <div class="tm-board">
                <div class="tm-clip"></div>
                <div class="tm-head"><span>Tarefa</span><span>Situação</span><span>Memória</span></div>
                <ul></ul>
            </div>
            <div class="tm-foot">
                <span class="tm-count"></span>
                <button type="button" class="tm-switch" disabled>Alternar para</button>
                <button type="button" class="tm-kill" disabled>Finalizar tarefa</button>
            </div>
        </div>`;

        const $ = q => el.querySelector(q);
        const list = $('ul'), kill = $('.tm-kill'), go = $('.tm-switch');
        const data = { cpu: Array(POINTS).fill(0), mem: Array(POINTS).fill(0) };
        let selected = null, signature = '', spike = 0, lastCount = 0;

        // janela ativa = a visível mais à frente, sem contar o próprio gerenciador
        const front = ids => ids.filter(id => id !== win.id && !windowState[id].minimized)
            .sort((a, b) => document.getElementById(b).style.zIndex - document.getElementById(a).style.zIndex)[0];

        function renderList() {
            const ids = Object.keys(windowState).filter(id => document.getElementById(id));
            const active = front(ids);
            if (!ids.includes(selected)) selected = null;
            kill.disabled = go.disabled = !selected;
            $('.tm-count').textContent = `${ids.length} ${ids.length === 1 ? 'tarefa' : 'tarefas'}`;
            const next = ids.map(id => id + windowState[id].minimized + (id === active) + (id === selected)).join();
            if (next === signature) return ids;
            signature = next;
            list.replaceChildren(...ids.map(id => {
                const { app, minimized } = windowState[id];
                const li = document.createElement('li');
                li.tabIndex = 0;
                li.dataset.id = id;
                li.classList.toggle('on', id === selected);
                const state = minimized ? 'Minimizada' : id === active ? 'Em uso' : 'Aberta';
                li.innerHTML = `<span><i class="fas ${app.icon}"></i>${app.name}</span><span>${state}</span><span>${memOf(app.id)} MB</span>`;
                return li;
            }));
            return ids;
        }

        function draw(key) {
            const c = $(`[data-g="${key}"]`), w = c.clientWidth, h = c.clientHeight;
            if (!w) return; // minimizada
            if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
            const g = c.getContext('2d'), step = w / (POINTS - 1);
            g.clearRect(0, 0, w, h);
            g.strokeStyle = key === 'cpu' ? '#6dff8f' : '#ffc14d';
            g.lineWidth = 1.8;
            g.beginPath();
            data[key].forEach((v, i) => g[i ? 'lineTo' : 'moveTo'](i * step, h - 2 - v / 100 * (h - 4)));
            g.stroke();
        }

        function tick() {
            if (document.hidden || windowState[win.id]?.minimized) return; // parado quando ninguém vê
            const ids = renderList();
            if (ids.length !== lastCount) { spike = 30; lastCount = ids.length; } // abrir/fechar dá um pico
            const used = SYSTEM + ids.reduce((s, id) => s + memOf(windowState[id].app.id), 0);
            const busy = ids.filter(id => !windowState[id].minimized);
            const cpu = Math.round(Math.min(99, 4 + busy.reduce((s, id) => s + memOf(windowState[id].app.id) / 9, 0) + Math.random() * 12 + spike));
            spike = spike > 1 ? spike * 0.4 : 0;
            const mem = Math.min(99, used / TOTAL * 100 + Math.random() * 1.5);
            data.cpu.push(cpu); data.cpu.shift();
            data.mem.push(mem); data.mem.shift();
            $('[data-o="cpu"]').textContent = cpu + '%';
            $('[data-o="mem"]').textContent = `${used} / ${TOTAL} MB`;
            draw('cpu'); draw('mem');
        }

        const switchTo = () => selected && windowState[selected]?.taskIcon.click();
        list.onclick = e => { const li = e.target.closest('li'); if (li) { selected = li.dataset.id; renderList(); } };
        list.ondblclick = switchTo;
        list.onkeydown = e => {
            const li = e.target.closest('li');
            if (!li) return;
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selected = li.dataset.id; renderList(); }
            if (e.key === 'Delete') { closeWindow(li.dataset.id); renderList(); }
        };
        // o clique no botão também traz o gerenciador à frente; por isso a troca vem depois
        go.onclick = e => { e.stopPropagation(); switchTo(); };
        kill.onclick = () => { if (selected) { closeWindow(selected); if (win.isConnected) renderList(); } };

        tick();
        const timer = setInterval(() => win.isConnected ? tick() : clearInterval(timer), 1500);
    }

    new MutationObserver(muts => muts.forEach(m => m.addedNodes.forEach(win => {
        if (!win.classList?.contains('window') || windowState[win.id]?.app.id !== ID) return;
        win.dataset.app = ID;
        mount(win);
    }))).observe(document.getElementById('windows-area'), { childList: true });
})();
