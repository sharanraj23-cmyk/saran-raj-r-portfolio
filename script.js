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

// Canvas-based neural field: five project stones orbit, connect, collide and feed a central sun.
const spaceCanvas = document.querySelector('#space-canvas');
const spaceFocus = document.querySelector('#space-focus');
const spaceStage = document.querySelector('#immersive-stage');
const spaceCtx = spaceCanvas?.getContext('2d');
const spaceProjects = [
  { index: '01', short: 'AI 5G NETWORK', target: 'projects' },
  { index: '02', short: 'MALWARE DETECTION', target: 'projects' },
  { index: '03', short: 'FACE ATTENDANCE', target: 'projects' },
  { index: '04', short: 'TEACHER DASHBOARD', target: 'projects' },
  { index: '05', short: 'COLLEGE MANAGEMENT', target: 'projects' },
];
let spaceNodes = [];
let spaceSize = { width: 0, height: 0, ratio: 1 };
let selectedSpaceNode = null;
let spacePointer = { x: 0, y: 0, active: false };

function resizeSpace() {
  if (!spaceCanvas || !spaceCtx || !spaceStage) return;
  const box = spaceStage.getBoundingClientRect();
  spaceSize = { width: box.width, height: box.height, ratio: Math.min(window.devicePixelRatio || 1, 2) };
  spaceCanvas.width = Math.floor(box.width * spaceSize.ratio);
  spaceCanvas.height = Math.floor(box.height * spaceSize.ratio);
  spaceCtx.setTransform(spaceSize.ratio, 0, 0, spaceSize.ratio, 0, 0);
  if (!spaceNodes.length) {
    spaceNodes = spaceProjects.map((project, index) => ({
      ...project,
      x: box.width * (.18 + (index % 3) * .31),
      y: box.height * (.2 + Math.floor(index / 3) * .5 + (index % 2) * .1),
      vx: (index % 2 ? -1 : 1) * (.12 + index * .01),
      vy: (index % 2 ? .08 : -.1),
      radius: 15 + (index % 2) * 4,
      pulse: index * 1.4,
    }));
  }
}

function drawSpaceNode(ctx, node, time, isSelected) {
  const pulse = 1 + Math.sin(time * .002 + node.pulse) * .08;
  const r = node.radius * pulse;
  ctx.save();
  ctx.translate(node.x, node.y);
  ctx.rotate(Math.sin(time * .0005 + node.pulse) * .25);
  ctx.shadowBlur = isSelected ? 28 : 15;
  ctx.shadowColor = isSelected ? '#d8ff4f' : '#7165e8';
  const gradient = ctx.createLinearGradient(-r, -r, r, r);
  gradient.addColorStop(0, isSelected ? '#efffa0' : '#9c92ff');
  gradient.addColorStop(.45, '#4c49a5');
  gradient.addColorStop(1, '#11142f');
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.moveTo(-r * .8, -r * .35); ctx.lineTo(-r * .2, -r); ctx.lineTo(r * .75, -r * .68);
  ctx.lineTo(r, r * .3); ctx.lineTo(r * .2, r); ctx.lineTo(-r, r * .65); ctx.closePath(); ctx.fill();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = isSelected ? '#d8ff4f' : '#aaa5ff88'; ctx.lineWidth = 1; ctx.stroke();
  ctx.fillStyle = '#fff'; ctx.font = '700 8px DM Mono, monospace'; ctx.textAlign = 'center'; ctx.fillText(node.index, 0, 3);
  ctx.restore();
}

function animateSpace(time = 0) {
  if (!spaceCtx || !spaceCanvas || !spaceSize.width) return;
  const ctx = spaceCtx;
  const { width, height } = spaceSize;
  ctx.clearRect(0, 0, width, height);
  const cx = width * .5; const cy = height * .5;
  const sun = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.min(width, height) * .2);
  sun.addColorStop(0, '#fff'); sun.addColorStop(.03, '#ffe7a4'); sun.addColorStop(.15, '#ffad4d99'); sun.addColorStop(.42, '#ff74291f'); sun.addColorStop(1, '#ff742900');
  ctx.fillStyle = sun; ctx.beginPath(); ctx.arc(cx, cy, Math.min(width, height) * .2, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#ffbd6438'; ctx.lineWidth = 1;
  for (let ring = 1; ring <= 3; ring += 1) { ctx.beginPath(); ctx.ellipse(cx, cy, ring * width * .12, ring * height * .07, time * .00015 * ring, 0, Math.PI * 2); ctx.stroke(); }
  spaceNodes.forEach((node, index) => {
    const dx = cx - node.x; const dy = cy - node.y;
    node.vx += dx * .000002; node.vy += dy * .000002;
    node.x += node.vx + Math.sin(time * .0007 + node.pulse) * .08;
    node.y += node.vy + Math.cos(time * .0006 + node.pulse) * .08;
    if (node.x < 30 || node.x > width - 30) node.vx *= -1;
    if (node.y < 30 || node.y > height - 30) node.vy *= -1;
    spaceNodes.slice(index + 1).forEach((other) => {
      const distance = Math.hypot(other.x - node.x, other.y - node.y);
      if (distance < width * .38) { ctx.strokeStyle = `rgba(133,126,255,${Math.max(.05, .38 - distance / (width * .38))})`; ctx.lineWidth = distance < 130 ? 1.4 : .7; ctx.beginPath(); ctx.moveTo(node.x, node.y); ctx.lineTo(other.x, other.y); ctx.stroke(); }
    });
    const sunDistance = Math.hypot(node.x - cx, node.y - cy);
    if (sunDistance < width * .19) { node.vx *= -.92; node.vy *= -.92; }
    drawSpaceNode(ctx, node, time, node === selectedSpaceNode);
  });
  if (!reduceMotion.matches) requestAnimationFrame(animateSpace);
}

function updateSpaceSelection(event) {
  if (!spaceStage) return;
  const box = spaceStage.getBoundingClientRect();
  const x = event.clientX - box.left; const y = event.clientY - box.top;
  spacePointer = { x, y, active: true };
  spaceStage.style.setProperty('--light-x', `${(x / box.width) * 100}%`);
  spaceStage.style.setProperty('--light-y', `${(y / box.height) * 100}%`);
  selectedSpaceNode = spaceNodes.reduce((closest, node) => (Math.hypot(node.x - x, node.y - y) < Math.hypot(closest.x - x, closest.y - y) ? node : closest), spaceNodes[0]);
  const distance = selectedSpaceNode ? Math.hypot(selectedSpaceNode.x - x, selectedSpaceNode.y - y) : Infinity;
  if (spaceFocus && selectedSpaceNode && distance < 70) {
    spaceFocus.classList.add('is-visible'); spaceFocus.style.left = `${selectedSpaceNode.x}px`; spaceFocus.style.top = `${selectedSpaceNode.y - 70}px`;
    spaceFocus.querySelector('.focus-index').textContent = selectedSpaceNode.index;
    spaceFocus.querySelector('strong').textContent = selectedSpaceNode.short;
  } else spaceFocus?.classList.remove('is-visible');
}

spaceStage?.addEventListener('pointermove', updateSpaceSelection, { passive: true });
spaceStage?.addEventListener('pointerleave', () => { spacePointer.active = false; spaceFocus?.classList.remove('is-visible'); });
spaceStage?.addEventListener('click', (event) => { if (event.target === spaceFocus) return; if (selectedSpaceNode && spaceFocus?.classList.contains('is-visible')) spaceFocus.click(); });
spaceFocus?.addEventListener('click', () => document.querySelector('#projects')?.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth' }));
window.addEventListener('resize', resizeSpace);
resizeSpace();
if (spaceCtx) { animateSpace(); if (reduceMotion.matches) animateSpace(); }
