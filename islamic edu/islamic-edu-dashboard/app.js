// app.js — Dashboard Pendidikan Islam Semester 2

// ============================================================
// DATA
// ============================================================

/** @type {{ id: number, nama: string, bab: string, status: 'pending'|'in-progress'|'done' }[]} */
let topics = [
  { id: 1, nama: 'Rukun Iman',           bab: 'Akidah',   status: 'done' },
  { id: 2, nama: 'Solat Fardhu',         bab: 'Fiqh',     status: 'done' },
  { id: 3, nama: 'Zakat Fitrah',         bab: 'Fiqh',     status: 'in-progress' },
  { id: 4, nama: 'Sirah Nabi Muhammad',  bab: 'Sirah',    status: 'in-progress' },
  { id: 5, nama: 'Akhlak Mulia',         bab: 'Akhlak',   status: 'pending' },
  { id: 6, nama: 'Surah Al-Fatihah',     bab: 'Al-Quran', status: 'done' },
  { id: 7, nama: 'Tajwid Asas',          bab: 'Al-Quran', status: 'pending' },
];

let nextId = topics.length + 1;

// ============================================================
// DATA — TUGASAN
// ============================================================

/**
 * Tarikh relatif kepada 2026-12-01 (tarikh semasa):
 *   - 2026-11-28 → sudah lepas (overdue)
 *   - 2026-12-02 → 1 hari lagi (urgent)
 *   - 2026-12-03 → 2 hari lagi (urgent)
 *   - 2026-12-06 → 5 hari lagi (normal)
 *   - 2026-12-10 → 9 hari lagi (normal)
 *
 * @type {{ id: number, nama: string, jenis: 'Kuiz'|'Esei'|'Hafazan', deadline: string }[]}
 */
let tasks = [
  { id: 1, nama: 'Kuiz Rukun Iman',          jenis: 'Kuiz',    deadline: '2026-12-02' },
  { id: 2, nama: 'Esei Akhlak Mulia',         jenis: 'Esei',    deadline: '2026-12-06' },
  { id: 3, nama: 'Hafazan Surah Al-Mulk',     jenis: 'Hafazan', deadline: '2026-11-28' },
  { id: 4, nama: 'Kuiz Fiqh Zakat',           jenis: 'Kuiz',    deadline: '2026-12-03' },
  { id: 5, nama: 'Esei Sirah Nabi Muhammad',  jenis: 'Esei',    deadline: '2026-12-10' },
];

let nextTaskId = tasks.length + 1;

// ============================================================
// STATUS HELPERS
// ============================================================

const STATUS_CONFIG = {
  'pending':     { label: 'Belum Mula',   badgeClass: 'bg-danger' },
  'in-progress': { label: 'Dalam Proses', badgeClass: 'bg-warning text-dark' },
  'done':        { label: 'Selesai',      badgeClass: 'bg-success' },
};

// ============================================================
// RENDER FUNCTIONS
// ============================================================

/**
 * Render semua topik ke dalam #topics-list,
 * kemudian kemaskini progress bar.
 */
function renderTopics() {
  const list = document.getElementById('topics-list');
  list.innerHTML = '';

  topics.forEach(function (topic) {
    const cfg = STATUS_CONFIG[topic.status];

    const li = document.createElement('li');
    li.className = 'list-group-item px-0 py-2';

    li.innerHTML = `
      <div class="d-flex align-items-center gap-2 flex-wrap">
        <div class="flex-grow-1 min-w-0">
          <span class="fw-semibold">${escapeHtml(topic.nama)}</span>
          <span class="text-muted small ms-1">— ${escapeHtml(topic.bab)}</span>
        </div>
        <span class="badge ${cfg.badgeClass}" id="badge-${topic.id}">${cfg.label}</span>
        <select
          class="form-select status-select"
          data-id="${topic.id}"
          aria-label="Tukar status topik ${escapeHtml(topic.nama)}"
        >
          <option value="pending"     ${topic.status === 'pending'     ? 'selected' : ''}>Belum Mula</option>
          <option value="in-progress" ${topic.status === 'in-progress' ? 'selected' : ''}>Dalam Proses</option>
          <option value="done"        ${topic.status === 'done'        ? 'selected' : ''}>Selesai</option>
        </select>
        <button
          class="btn-padam delete-btn"
          data-id="${topic.id}"
          aria-label="Padam topik ${escapeHtml(topic.nama)}"
        >🗑</button>
      </div>
    `;

    list.appendChild(li);
  });

  updateProgress();
}

/**
 * Kira peratusan topik "done" dan kemaskini progress bar + label.
 */
function updateProgress() {
  const total = topics.length;
  const done  = topics.filter(function (t) { return t.status === 'done'; }).length;
  const pct   = total === 0 ? 0 : Math.round((done / total) * 100);

  const bar   = document.getElementById('topics-progress-bar');
  const label = document.getElementById('progress-label');

  bar.style.width        = pct + '%';
  bar.setAttribute('aria-valuenow', pct);
  label.textContent      = pct + '%';
}

// ============================================================
// TASK HELPERS
// ============================================================

/** Konfigurasi badge jenis tugasan */
const TASK_TYPE_CONFIG = {
  'Kuiz':    { badgeClass: 'bg-primary' },
  'Esei':    { badgeClass: 'bg-info text-dark' },
  'Hafazan': { badgeClass: 'bg-warning text-dark' },
};

/**
 * Pulangkan status deadline tugasan.
 * @param {string} deadline — format 'YYYY-MM-DD'
 * @returns {'overdue'|'urgent'|'normal'}
 */
function getDeadlineStatus(deadline) {
  const today     = new Date();
  today.setHours(0, 0, 0, 0);
  const deadlineDate = new Date(deadline + 'T00:00:00');

  const diffMs   = deadlineDate - today;
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays < 0)  return 'overdue';
  if (diffDays <= 3) return 'urgent';
  return 'normal';
}

/**
 * Render semua tugasan ke dalam #tasks-list,
 * disusun mengikut tarikh deadline paling dekat dahulu.
 */
function renderTasks() {
  const list = document.getElementById('tasks-list');
  list.innerHTML = '';

  const sorted = tasks.slice().sort(function (a, b) {
    return new Date(a.deadline) - new Date(b.deadline);
  });

  sorted.forEach(function (task) {
    const typeCfg = TASK_TYPE_CONFIG[task.jenis] || { badgeClass: 'bg-secondary' };
    const status  = getDeadlineStatus(task.deadline);

    let warningBadge = '';
    if (status === 'urgent') {
      warningBadge = '<span class="badge bg-danger ms-1">⚠️ Hampir Tamat</span>';
    } else if (status === 'overdue') {
      warningBadge = '<span class="badge bg-dark ms-1">❌ Tamat Tempoh</span>';
    }

    const li = document.createElement('li');
    li.className = 'list-group-item px-0 py-2';

    li.innerHTML = `
      <div class="d-flex align-items-center gap-2 flex-wrap">
        <div class="flex-grow-1 min-w-0">
          <span class="fw-semibold">${escapeHtml(task.nama)}</span>
          <div class="d-flex align-items-center gap-1 mt-1 flex-wrap">
            <span class="badge ${typeCfg.badgeClass}">${escapeHtml(task.jenis)}</span>
            <span class="text-muted small">📅 ${escapeHtml(task.deadline)}</span>
            ${warningBadge}
          </div>
        </div>
        <button
          class="btn-padam delete-task-btn"
          data-id="${task.id}"
          aria-label="Padam tugasan ${escapeHtml(task.nama)}"
        >🗑</button>
      </div>
    `;

    list.appendChild(li);
  });
}

// ============================================================
// HELPERS
// ============================================================

/** Elak XSS — escape teks sebelum inject ke innerHTML */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ============================================================
// EVENT LISTENERS
// ============================================================

// 1. Status dropdown — event delegation pada #topics-list
document.getElementById('topics-list').addEventListener('change', function (e) {
  if (!e.target.classList.contains('status-select')) return;

  const id        = Number(e.target.dataset.id);
  const newStatus = e.target.value;
  const topic     = topics.find(function (t) { return t.id === id; });
  if (!topic) return;

  topic.status = newStatus;

  // Kemaskini badge tanpa render semula keseluruhan senarai
  const cfg   = STATUS_CONFIG[newStatus];
  const badge = document.getElementById('badge-' + id);
  if (badge) {
    badge.className   = 'badge ' + cfg.badgeClass;
    badge.textContent = cfg.label;
  }

  updateProgress();
});

// 2. Butang padam — event delegation pada #topics-list
document.getElementById('topics-list').addEventListener('click', function (e) {
  const btn = e.target.closest('.delete-btn');
  if (!btn) return;

  const id = Number(btn.dataset.id);
  topics = topics.filter(function (t) { return t.id !== id; });
  renderTopics();
});

// 3. Borang tambah topik
document.getElementById('add-topic-form').addEventListener('submit', function (e) {
  e.preventDefault();

  const nameInput = document.getElementById('input-topic-name');
  const babSelect = document.getElementById('input-topic-bab');

  const nama = nameInput.value.trim();
  const bab  = babSelect.value;

  if (!nama || !bab) return;

  topics.push({ id: nextId++, nama: nama, bab: bab, status: 'pending' });

  nameInput.value  = '';
  babSelect.value  = '';

  renderTopics();
});

// 4. Butang padam tugasan — event delegation pada #tasks-list
document.getElementById('tasks-list').addEventListener('click', function (e) {
  const btn = e.target.closest('.delete-task-btn');
  if (!btn) return;

  const id = Number(btn.dataset.id);
  tasks = tasks.filter(function (t) { return t.id !== id; });
  renderTasks();
});

// 5. Borang tambah tugasan
document.getElementById('add-task-form').addEventListener('submit', function (e) {
  e.preventDefault();

  const nameInput     = document.getElementById('input-task-name');
  const typeSelect    = document.getElementById('input-task-type');
  const deadlineInput = document.getElementById('input-task-deadline');

  const nama     = nameInput.value.trim();
  const jenis    = typeSelect.value;
  const deadline = deadlineInput.value;

  if (!nama || !jenis || !deadline) return;

  tasks.push({ id: nextTaskId++, nama: nama, jenis: jenis, deadline: deadline });

  nameInput.value     = '';
  typeSelect.value    = '';
  deadlineInput.value = '';

  renderTasks();
});

// ============================================================
// INIT
// ============================================================
renderTopics();
renderTasks();
