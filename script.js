const toast = document.getElementById('toast');
const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');

function showToast(msg, isError = false) {
  if (!toast) return;
  toast.textContent = msg;
  toast.style.backgroundColor = isError ? '#991B1B' : '#0B2C4D';
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3200);
}

if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = (document.getElementById('name')?.value || '').trim();
    const email = (document.getElementById('email')?.value || '').trim();
    const subject = (document.getElementById('subject')?.value || '').trim() || 'Pesan dari Portofolio';
    const message = (document.getElementById('message')?.value || '').trim();

    const body = `Nama: ${name}\nEmail: ${email}\n\n${message}`;
    // Ganti dengan email kamu agar pesan terkirim ke alamatmu
    const to = 'email-kamu@example.com';
    const mailto = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    showToast('Membuka aplikasi email...', false);
    contactForm.reset();
  });
}

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Project detail modal
const projects = {
  'ui-umkm': {
    title: 'UI-UMKM-MAHASISWA',
    tag: 'UI/UX',
    stack: 'Desain Antarmuka Web',
    description: 'Proyek perancangan antarmuka (UI) platform UMKM yang ditujukan untuk mahasiswa di sekitar UIN Salatiga. Fokus pada tampilan yang bersih, informatif, dan ramah pengguna agar mahasiswa mudah menemukan serta mempromosikan produk UMKM lokal.',
    image: 'images/ui-umkm.png',
    github: 'https://github.com/ongiilaa/UI-UMKM-MAHASISWA'
  },
  'ollashop': {
    title: 'ollashop',
    tag: 'Mobile App',
    stack: 'Dart · Flutter',
    description: 'Aplikasi mobile bertema coffee shop/olshop yang dibangun dengan Flutter. Mencakup halaman onboarding dan alur dasar aplikasi belanja sebagai latihan pengembangan aplikasi mobile lintas platform.',
    image: 'images/ollashop.png',
    github: 'https://github.com/ongiilaa/ollashop'
  },
  'swagger-api': {
    title: 'swagger-API',
    tag: 'Backend / API',
    stack: 'JavaScript · Node.js · Express · Swagger (OpenAPI 3.0)',
    description: 'REST API CRUD untuk data mahasiswa (nama, alamat, IPK, semester, hobi). Dilengkapi dokumentasi interaktif Swagger UI sehingga endpoint (GET, POST, PUT, DELETE) mudah diuji dan dipahami.',
    image: 'images/swagger-api.png',
    github: 'https://github.com/ongiilaa/swagger-API'
  },
  'sqlite': {
    title: 'Sqlite',
    tag: 'Database',
    stack: 'C++ · SQLite',
    description: 'Proyek eksplorasi implementasi database SQLite menggunakan C++. Berfokus pada pengelolaan data lokal dan operasi dasar basis data (CRUD) melalui pemrograman C++.',
    image: 'images/sqlite.png',
    github: 'https://github.com/ongiilaa/Sqlite'
  },
  'perkopian': {
    title: 'perkopian-new',
    tag: 'Web',
    stack: 'Web (HTML/CSS/JS)',
    description: 'Proyek web bertema perkopian/kafe untuk menampilkan katalog dan informasi produk kopi secara online. Dirancang sebagai halaman promosi yang sederhana dan mudah diakses.',
    image: 'images/perkopian-new.png',
    github: 'https://github.com/ongiilaa/perkopian-new'
  }
};

const projectModal = document.getElementById('projectModal');
const projectModalTitle = document.getElementById('projectModalTitle');
const projectModalTag = document.getElementById('projectModalTag');
const projectModalStack = document.getElementById('projectModalStack');
const projectModalDesc = document.getElementById('projectModalDesc');
const projectModalImage = document.getElementById('projectModalImage');
const projectModalImageFallback = document.getElementById('projectModalImageFallback');
const projectModalImageHint = document.getElementById('projectModalImageHint');
const projectModalGithub = document.getElementById('projectModalGithub');

function openProject(slug) {
  const p = projects[slug];
  if (!p || !projectModal) return;

  projectModalTitle.textContent = p.title;
  projectModalTag.textContent = p.tag;
  projectModalStack.textContent = p.stack;
  projectModalDesc.textContent = p.description;
  projectModalGithub.href = p.github;
  projectModalImageHint.textContent = 'Path: ' + p.image;

  // reset image state then load
  projectModalImage.classList.add('hidden');
  projectModalImageFallback.classList.remove('hidden');
  projectModalImage.alt = 'Screenshot proyek ' + p.title;
  projectModalImage.onload = function () {
    projectModalImage.classList.remove('hidden');
    projectModalImageFallback.classList.add('hidden');
  };
  projectModalImage.onerror = function () {
    projectModalImage.classList.add('hidden');
    projectModalImageFallback.classList.remove('hidden');
  };
  projectModalImage.src = p.image;

  projectModal.classList.add('open');
  projectModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
}

function closeProject() {
  if (!projectModal) return;
  projectModal.classList.remove('open');
  projectModal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  // stop loading stale image
  if (projectModalImage) {
    projectModalImage.onload = null;
    projectModalImage.onerror = null;
    projectModalImage.removeAttribute('src');
  }
}

document.querySelectorAll('[data-project]').forEach((card) => {
  card.addEventListener('click', function () {
    openProject(this.getAttribute('data-project'));
  });
});

document.querySelectorAll('[data-close-modal]').forEach((el) => {
  el.addEventListener('click', closeProject);
});

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && projectModal && projectModal.classList.contains('open')) {
    closeProject();
  }
});
