const navbar = document.querySelector('.navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const searchBtn = document.getElementById('searchBtn');
const searchInput = document.getElementById('searchInput');

// --- Navbar Scroll Effect ---
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  updateScrollProgress();
});

// --- Scroll Progress Bar ---
const progressBar = document.createElement('div');
progressBar.className = 'scroll-progress';
document.body.appendChild(progressBar);

function updateScrollProgress() {
  const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrolled = (winScroll / height) * 100;
  progressBar.style.width = scrolled + "%";
}

// --- Nav Toggle ---
navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.classList.toggle('open', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// --- Mouse Parallax Effect ---
const heroVisual = document.querySelector('.hero-visual');
const orbs = document.querySelectorAll('.orb');
const heroFigure = document.querySelector('.hero-figure');

if (heroVisual) {
  window.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;

    orbs.forEach((orb, index) => {
      const factor = (index + 1) * 15;
      orb.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
    });

    if (heroFigure) {
      heroFigure.style.transform = `translate(${x * 10}px, ${y * 10}px)`;
    }
  });
}

// --- Close Menu on Link Click ---
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// --- Smooth Search Logic ---
function handleSearch() {
  const query = searchInput.value.trim();
  if (!query) {
    searchInput.focus();
    searchInput.classList.add('shake');
    setTimeout(() => { searchInput.classList.remove('shake'); }, 500);
    return;
  }
  
  const originalText = searchBtn.textContent;
  searchBtn.innerHTML = '<span class="loader"></span>';
  searchBtn.disabled = true;
  
  setTimeout(() => {
    searchBtn.textContent = originalText;
    searchBtn.disabled = false;
    const features = document.getElementById('features');
    if (features) {
      features.scrollIntoView({ behavior: 'smooth' });
    }
  }, 1000);
}

searchBtn.addEventListener('click', handleSearch);
searchInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') handleSearch();
});

// --- Reveal Animations ---
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.feature-card, .category-card, .browse-heading, .hero-content').forEach(el => {
  el.classList.add('reveal-init');
  observer.observe(el);
});

// Staggered delay for category cards
document.querySelectorAll('.category-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.05}s`;
});
