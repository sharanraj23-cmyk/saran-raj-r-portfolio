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
    html: `<div class="demo-form"><label for="traffic-load">Network traffic load <output id="traffic-value">60%</output></label><input id="traffic-load" type="range" min="10" max="100" value="60"><button class="demo-action" id="traffic-run" type="button">Analyze traffic</button><p class="demo-result" id="traffic-result" role="status">Move the slider and run a basic allocation recommendation.</p></div>`,
    init() {
      const load = document.querySelector('#traffic-load');
      const value = document.querySelector('#traffic-value');
      const result = document.querySelector('#traffic-result');
      load.addEventListener('input', () => { value.textContent = `${load.value}%`; });
      document.querySelector('#traffic-run').addEventListener('click', () => {
        const level = Number(load.value);
        result.textContent = level > 75 ? 'High load detected — prioritize capacity and route traffic to available resources.' : level > 45 ? 'Moderate load — balance resources and continue monitoring traffic patterns.' : 'Low load — current capacity looks comfortable; keep monitoring for changes.';
      });
    },
  },
  malware: {
    title: 'Malware detection checker',
    html: `<div class="demo-form"><label for="file-name">File name</label><input id="file-name" type="text" placeholder="example.exe"><button class="demo-action" id="malware-run" type="button">Run safe check</button><p class="demo-result" id="malware-result" role="status">This educational check only looks at the file name; it never opens or scans files.</p></div>`,
    init() {
      document.querySelector('#malware-run').addEventListener('click', () => {
        const input = document.querySelector('#file-name');
        const result = document.querySelector('#malware-result');
        const name = input.value.trim().toLowerCase();
        if (!name) { result.textContent = 'Enter a file name to check.'; return; }
        const suspicious = /\\.(exe|scr|bat|cmd|vbs)$/i.test(name) || /(crack|keygen|payload|invoice)/i.test(name);
        result.textContent = suspicious ? 'Review recommended — the name matches a simple heuristic rule. Do not open unknown files.' : 'No simple name-based warning found. This is not proof that the file is safe.';
      });
    },
  },
  attendance: {
    title: 'Attendance recorder',
    html: `<div class="demo-form"><label for="student-name">Student name</label><input id="student-name" type="text" placeholder="Enter a student name"><button class="demo-action" id="attendance-run" type="button">Mark present</button><ul class="demo-list" id="attendance-list" aria-live="polite"><li>No attendance marked yet.</li></ul></div>`,
    init() {
      const list = document.querySelector('#attendance-list');
      document.querySelector('#attendance-run').addEventListener('click', () => {
        const input = document.querySelector('#student-name');
        const name = input.value.trim();
        if (!name) return;
        if (list.children.length === 1 && list.firstElementChild.textContent.includes('No attendance')) list.innerHTML = '';
        const item = document.createElement('li');
        item.textContent = `${name} — Present`;
        list.appendChild(item);
        input.value = '';
      });
    },
  },
  dashboard: {
    title: 'Teacher dashboard',
    html: `<div class="demo-form"><label for="student-filter">Find a student</label><input id="student-filter" type="search" placeholder="Search records"><div class="demo-table" id="dashboard-table"><div><strong>Name</strong><strong>Status</strong></div><div><span>Arun Kumar</span><span>Present</span></div><div><span>Divya S</span><span>Absent</span></div><div><span>Hari Prasath</span><span>Present</span></div></div></div>`,
    init() {
      const input = document.querySelector('#student-filter');
      const rows = [...document.querySelectorAll('#dashboard-table > div:not(:first-child)')];
      input.addEventListener('input', () => {
        const query = input.value.toLowerCase();
        rows.forEach((row) => { row.hidden = !row.textContent.toLowerCase().includes(query); });
      });
    },
  },
  college: {
    title: 'College records manager',
    html: `<div class="demo-form"><label for="record-name">New record</label><input id="record-name" type="text" placeholder="Student or department name"><button class="demo-action" id="college-run" type="button">Add record</button><ul class="demo-list" id="college-list"><li>Computer Science and Engineering</li><li>Mahendra Institute of Technology</li></ul></div>`,
    init() {
      document.querySelector('#college-run').addEventListener('click', () => {
        const input = document.querySelector('#record-name');
        const name = input.value.trim();
        if (!name) return;
        const item = document.createElement('li');
        item.textContent = name;
        document.querySelector('#college-list').appendChild(item);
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
