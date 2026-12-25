const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');

menuButton?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });
});

const finePointer = window.matchMedia('(pointer: fine)');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (finePointer.matches && !reduceMotion.matches) {
  document.querySelectorAll('.project-card, .skill-card').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const box = card.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - 0.5;
      const y = (event.clientY - box.top) / box.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${y * -4}deg) rotateY(${x * 4}deg) translateY(-8px) translateZ(12px)`;
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });
}

const demoModal = document.querySelector('#demo-modal');
const demoContent = document.querySelector('#demo-content');
const demoTitle = document.querySelector('#demo-title');
const demoClose = document.querySelector('.demo-close');

const demoTemplates = {
  traffic: {
    title: '5G traffic optimizer',
    html: `<div class="demo-form"><div class="demo-kpis"><div><strong id="traffic-kpi">60%</strong><small>Load</small></div><div><strong id="traffic-latency">24 ms</strong><small>Latency</small></div><div><strong id="traffic-capacity">72%</strong><small>Capacity</small></div></div><label for="traffic-load">Network traffic load <output id="traffic-value">60%</output></label><input id="traffic-load" type="range" min="10" max="100" value="60"><label for="traffic-users">Active users <output id="users-value">1200</output></label><input id="traffic-users" type="range" min="100" max="5000" value="1200" step="100"><button class="demo-action" id="traffic-run" type="button">Run optimization</button><p class="demo-result" id="traffic-result" role="status">Adjust the inputs to model a network allocation recommendation.</p></div>`,
    init() {
      const load = document.querySelector('#traffic-load');
      const users = document.querySelector('#traffic-users');
      const value = document.querySelector('#traffic-value');
      const usersValue = document.querySelector('#users-value');
      const result = document.querySelector('#traffic-result');
      load.addEventListener('input', () => { value.textContent = `${load.value}%`; });
      users.addEventListener('input', () => { usersValue.textContent = Number(users.value).toLocaleString(); });
      document.querySelector('#traffic-run').addEventListener('click', () => {
        const level = Number(load.value);
        const latency = Math.round(12 + level * .22 + Number(users.value) / 700);
        document.querySelector('#traffic-kpi').textContent = `${level}%`;
        document.querySelector('#traffic-latency').textContent = `${latency} ms`;
        document.querySelector('#traffic-capacity').textContent = `${Math.max(18, 100 - level + 32)}%`;
        result.textContent = level > 75 ? 'High load — prioritize capacity and route traffic to available resources.' : level > 45 ? 'Balanced recommendation — distribute traffic across available resources.' : 'Low load — keep the current allocation and continue monitoring patterns.';
      });
    },
  },
  malware: {
    title: 'Malware detection checker',
    html: `<div class="demo-form"><label for="file-name">File name</label><input id="file-name" type="text" placeholder="example.exe"><label for="file-size">File size (MB)</label><input id="file-size" type="number" min="0" placeholder="12"><button class="demo-action" id="malware-run" type="button">Run safe scan</button><div class="scan-bar"><span id="scan-progress"></span></div><p class="demo-result" id="malware-result" role="status">This educational demo uses name and size heuristics only; it never opens or scans files.</p></div>`,
    init() {
      document.querySelector('#malware-run').addEventListener('click', () => {
        const input = document.querySelector('#file-name');
        const size = Number(document.querySelector('#file-size').value) || 0;
        const result = document.querySelector('#malware-result');
        const progress = document.querySelector('#scan-progress');
        const name = input.value.trim().toLowerCase();
        if (!name) { result.textContent = 'Enter a file name to check.'; return; }
        progress.style.width = '100%';
        const suspicious = /\\.(exe|scr|bat|cmd|vbs)$/i.test(name) || /(crack|keygen|payload|invoice)/i.test(name) || size > 500;
        result.textContent = suspicious ? 'Review recommended — a heuristic rule matched. Quarantine unknown files and use trusted security software.' : 'No simple heuristic warning found. This is not proof that the file is safe.';
      });
    },
  },
  attendance: {
    title: 'Attendance recorder',
    html: `<div class="demo-form"><div class="demo-kpis"><div><strong id="present-count">0</strong><small>Present</small></div><div><strong id="attendance-rate">0%</strong><small>Rate</small></div></div><label for="student-name">Student name</label><input id="student-name" type="text" placeholder="Enter a student name"><button class="demo-action" id="attendance-run" type="button">Mark present</button><ul class="demo-list" id="attendance-list" aria-live="polite"><li>No attendance marked yet.</li></ul></div>`,
    init() {
      const list = document.querySelector('#attendance-list');
      document.querySelector('#attendance-run').addEventListener('click', () => {
        const input = document.querySelector('#student-name');
        const name = input.value.trim();
        if (!name) return;
        if (list.children.length === 1 && list.firstElementChild.textContent.includes('No attendance')) list.innerHTML = '';
        const item = document.createElement('li');
        item.innerHTML = `<span>${name}</span><b>Present</b>`;
        list.appendChild(item);
        const count = list.children.length;
        document.querySelector('#present-count').textContent = count;
        document.querySelector('#attendance-rate').textContent = `${Math.min(100, count * 10)}%`;
        input.value = '';
      });
    },
  },
  dashboard: {
    title: 'Teacher dashboard',
    html: `<div class="demo-form"><div class="dashboard-toolbar"><input id="student-filter" type="search" placeholder="Search records"><select id="status-filter"><option value="all">All status</option><option value="Present">Present</option><option value="Absent">Absent</option></select></div><div class="demo-table" id="dashboard-table"><div><strong>Name</strong><strong>Status</strong></div><div data-status="Present"><span>Arun Kumar</span><span>Present</span></div><div data-status="Absent"><span>Divya S</span><span>Absent</span></div><div data-status="Present"><span>Hari Prasath</span><span>Present</span></div></div></div>`,
    init() {
      const input = document.querySelector('#student-filter');
      const status = document.querySelector('#status-filter');
      const rows = [...document.querySelectorAll('#dashboard-table > div:not(:first-child)')];
      const filterRows = () => {
        const query = input.value.toLowerCase();
        rows.forEach((row) => { row.hidden = !row.textContent.toLowerCase().includes(query) || (status.value !== 'all' && row.dataset.status !== status.value); });
      };
      input.addEventListener('input', filterRows); status.addEventListener('change', filterRows);
    },
  },
  college: {
    title: 'College records manager',
    html: `<div class="demo-form"><div class="dashboard-toolbar"><input id="record-name" type="text" placeholder="Student or department name"><button class="demo-action" id="college-run" type="button">Add record</button></div><div class="demo-table" id="college-list"><div><strong>Record</strong><strong>Action</strong></div><div><span>Computer Science and Engineering</span><button class="row-delete" type="button">Remove</button></div><div><span>Mahendra Institute of Technology</span><button class="row-delete" type="button">Remove</button></div></div></div>`,
    init() {
      const list = document.querySelector('#college-list');
      const bindRemove = (button) => button.addEventListener('click', () => button.parentElement.remove());
      document.querySelectorAll('.row-delete').forEach(bindRemove);
      document.querySelector('#college-run').addEventListener('click', () => {
        const input = document.querySelector('#record-name');
        const name = input.value.trim();
        if (!name) return;
        const item = document.createElement('div');
        item.innerHTML = `<span>${name}</span><button class="row-delete" type="button">Remove</button>`;
        list.appendChild(item);
        bindRemove(item.querySelector('.row-delete'));
        input.value = '';
      });
    },
  },
};

function openDemo(type) {
  const demo = demoTemplates[type];
  if (!demo || !demoModal || !demoContent) return;
  demoTitle.textContent = demo.title;
  demoContent.innerHTML = demo.html;
  demo.init();
  if (typeof demoModal.showModal === 'function') demoModal.showModal();
  else demoModal.setAttribute('open', '');
}

document.querySelectorAll('[data-demo]').forEach((button) => {
  button.addEventListener('click', () => openDemo(button.dataset.demo));
});

demoClose?.addEventListener('click', () => demoModal?.close());
demoModal?.addEventListener('click', (event) => {
  if (event.target === demoModal) demoModal.close();
});

// Small, accessible playground interaction for the editorial hero.
const creativeHero = document.querySelector('.creative-hero');
const playHint = document.querySelector('#play-hint');
const cursorOrb = document.querySelector('.cursor-orb');
let playMode = false;

playHint?.addEventListener('click', () => {
  playMode = !playMode;
  creativeHero?.classList.toggle('is-playing', playMode);
  playHint.setAttribute('aria-pressed', String(playMode));
  playHint.firstChild.textContent = playMode ? 'RESET THE STAGE ' : 'CLICK TO PLAY AROUND ';
});

if (finePointer.matches && !reduceMotion.matches) {
  window.addEventListener('pointermove', (event) => {
    document.body.classList.add('has-pointer');
    if (cursorOrb) {
      cursorOrb.style.left = `${event.clientX}px`;
      cursorOrb.style.top = `${event.clientY}px`;
    }
    if (!playMode || !creativeHero) return;
    const x = (event.clientX / window.innerWidth - 0.5) * 2;
    const y = (event.clientY / window.innerHeight - 0.5) * 2;
    const copy = creativeHero.querySelector('.hero-copy');
    const art = creativeHero.querySelector('.hero-art');
    if (copy) copy.style.transform = `translate3d(${x * -12}px, ${y * 8}px, 0)`;
    if (art) art.style.transform = `translate3d(${x * 16}px, ${y * -12}px, 0) rotate(${x * 1.5}deg)`;
  }, { passive: true });
}

// The hero scene mirrors the reference interaction language: light, rotate, pull, open.
const immersiveStage = document.querySelector('#immersive-stage');
const stageObject = document.querySelector('#stage-object');
let stagePointerDown = false;
let stageRightDown = false;
let stageHoldTimer;
let stageRotation = { x: -8, y: -20 };

function setStagePointer(event) {
  if (!immersiveStage) return;
  const box = immersiveStage.getBoundingClientRect();
  const x = Math.max(0, Math.min(100, ((event.clientX - box.left) / box.width) * 100));
  const y = Math.max(0, Math.min(100, ((event.clientY - box.top) / box.height) * 100));
  immersiveStage.style.setProperty('--light-x', `${x}%`);
  immersiveStage.style.setProperty('--light-y', `${y}%`);
  if (stageRightDown && stageObject) {
    stageRotation.y += event.movementX * .35;
    stageRotation.x = Math.max(-42, Math.min(42, stageRotation.x - event.movementY * .25));
    stageObject.style.setProperty('--rot-x', `${stageRotation.x}deg`);
    stageObject.style.setProperty('--rot-y', `${stageRotation.y}deg`);
  }
}

immersiveStage?.addEventListener('contextmenu', (event) => event.preventDefault());
immersiveStage?.addEventListener('pointerdown', (event) => {
  stagePointerDown = true;
  stageRightDown = event.button === 2;
  immersiveStage.setPointerCapture?.(event.pointerId);
  stageHoldTimer = window.setTimeout(() => immersiveStage.style.setProperty('--pull', '1.18'), 260);
  setStagePointer(event);
});
immersiveStage?.addEventListener('pointermove', (event) => {
  if (stagePointerDown || event.pointerType === 'mouse') setStagePointer(event);
});
immersiveStage?.addEventListener('pointerup', (event) => {
  stagePointerDown = false;
  stageRightDown = false;
  window.clearTimeout(stageHoldTimer);
  immersiveStage.style.setProperty('--pull', '1');
  immersiveStage.releasePointerCapture?.(event.pointerId);
});
immersiveStage?.addEventListener('pointerleave', () => {
  if (!stagePointerDown) immersiveStage.style.setProperty('--pull', '1');
});
stageObject?.addEventListener('click', () => {
  document.querySelector('#projects')?.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth' });
});
