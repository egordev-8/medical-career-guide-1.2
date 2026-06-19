// Reveal Animation

const revealElements = document.querySelectorAll('.reveal');

function revealOnScroll() {
  const windowHeight = window.innerHeight;

  revealElements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;

    if (elementTop < windowHeight - 100) {
      element.classList.add('active');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
revealOnScroll();


// Progress Bar

const progressBar = document.getElementById('progress-bar');

window.addEventListener('scroll', () => {
  const scrollTop = document.documentElement.scrollTop;

  const scrollHeight =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

  const progress = (scrollTop / scrollHeight) * 100;

  if (progressBar) {
    progressBar.style.width = progress + '%';
  }
});


// Back To Top

const backToTop =
  document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
  if (!backToTop) return;

  if (window.scrollY > 300) {
    backToTop.style.display = 'block';
  } else {
    backToTop.style.display = 'none';
  }
});

if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}


// Theme Switcher

const themeButton =
  document.getElementById('theme-toggle');

function setTheme(theme) {
  document.body.className = theme;

  localStorage.setItem('theme', theme);

  if (!themeButton) return;

  themeButton.textContent =
    theme === 'light-theme'
      ? '🌙'
      : '☀️';
}

const savedTheme =
  localStorage.getItem('theme');

if (savedTheme) {
  setTheme(savedTheme);
} else {
  const hour = new Date().getHours();

  if (hour >= 7 && hour < 19) {
    setTheme('light-theme');
  } else {
    setTheme('');
  }
}

if (themeButton) {
  themeButton.addEventListener('click', () => {
    if (
      document.body.classList.contains(
        'light-theme'
      )
    ) {
      setTheme('');
    } else {
      setTheme('light-theme');
    }
  });
}