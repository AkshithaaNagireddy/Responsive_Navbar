document.addEventListener('DOMContentLoaded', () => {
  
  // DOM Navigation Elements
  const header = document.getElementById('header');
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');
  const themeToggle = document.getElementById('themeToggle');
  const backToTopBtn = document.getElementById('backToTop');
  const scrollProgress = document.getElementById('scrollProgress');
  
  // Search Overlay Elements
  const searchBtn = document.getElementById('searchBtn');
  const searchOverlay = document.getElementById('searchOverlay');
  const searchCloseBtn = document.getElementById('searchCloseBtn');
  
  // Auth Views & Elements
  const loginView = document.getElementById('login-view');
  const signupView = document.getElementById('signup-view');
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');
  const unauthPanel = document.getElementById('unauthPanel');
  const authPanel = document.getElementById('authPanel');
  const userNameDisplay = document.getElementById('userNameDisplay');
  const logoutBtn = document.getElementById('logoutBtn');
  const dropdown = document.querySelector('.dropdown');

  /* ==========================================================================
     1. Live Authentication & User Session Management
     ========================================================================== */
  
  // Check if a user session exists in local storage
  function checkSession() {
    const activeUser = localStorage.getItem('smartNav_activeUser');
    if (activeUser) {
      userNameDisplay.textContent = activeUser;
      unauthPanel.classList.add('hidden');
      authPanel.classList.remove('hidden');
    } else {
      unauthPanel.classList.remove('hidden');
      authPanel.classList.add('hidden');
    }
  }

  // Handle Login Submission
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = document.getElementById('loginEmail').value;
    const derivedName = emailInput.split('@')[0].replace('.', ' ');
    const formattedName = derivedName.charAt(0).toUpperCase() + derivedName.slice(1);

    localStorage.setItem('smartNav_activeUser', formattedName);
    checkSession();
    alert(`Welcome back, ${formattedName}! You are now logged in.`);
    
    // Smoothly scroll back to Home View
    window.location.hash = '#home';
    hideAuthViews();
  });

  // Handle Signup Submission
  signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const signupName = document.getElementById('signupName').value;

    localStorage.setItem('smartNav_activeUser', signupName);
    checkSession();
    alert(`Account created successfully! Welcome, ${signupName}.`);
    
    // Smoothly scroll back to Home View
    window.location.hash = '#home';
    hideAuthViews();
  });

  // Handle Logout
  logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('smartNav_activeUser');
    checkSession();
    alert('You have logged out successfully.');
  });

  /* ==========================================================================
     2. Single-Page Application (SPA) View Router
     ========================================================================== */
  
  function hideAuthViews() {
    loginView.classList.add('hidden');
    signupView.classList.add('hidden');
  }

  function handleRouting() {
    const hash = window.location.hash;

    if (hash === '#login-view') {
      loginView.classList.remove('hidden');
      signupView.classList.add('hidden');
      loginView.scrollIntoView({ behavior: 'smooth' });
    } else if (hash === '#signup-view') {
      signupView.classList.remove('hidden');
      loginView.classList.add('hidden');
      signupView.scrollIntoView({ behavior: 'smooth' });
    } else if (hash.startsWith('#')) {
      hideAuthViews();
      const targetElement = document.querySelector(hash);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }

  window.addEventListener('hashchange', handleRouting);

  // Smooth scroll links
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const targetHash = link.getAttribute('href');
      if (targetHash === '#login-view' || targetHash === '#signup-view') {
        window.location.hash = targetHash;
      } else {
        hideAuthViews();
        const targetElement = document.querySelector(targetHash);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({ behavior: 'smooth' });
        }
      }
      // Close mobile navigation drawer if active
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });

  /* ==========================================================================
     3. Theme Switcher & System Controls
     ========================================================================== */
  const savedTheme = localStorage.getItem('smartNav_theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('smartNav_theme', newTheme);
    updateThemeIcon(newTheme);
  });

  function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    icon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  }

  // Mobile Hamburger Menu
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  // Mobile Dropdown Click Expansion
  if (dropdown) {
    const toggleBtn = dropdown.querySelector('.dropdown-toggle');
    toggleBtn.addEventListener('click', (e) => {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        dropdown.classList.toggle('open');
      }
    });
  }

  // Search Overlay Triggers
  searchBtn.addEventListener('click', () => {
    searchOverlay.classList.add('active');
    document.getElementById('searchInput').focus();
  });

  searchCloseBtn.addEventListener('click', () => {
    searchOverlay.classList.remove('active');
  });

  /* ==========================================================================
     4. Scroll Listeners (Header Shadow, Progress Bar & Back-to-Top)
     ========================================================================== */
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    header.classList.toggle('scrolled', scrollY > 20);
    scrollProgress.style.width = `${(scrollY / docHeight) * 100}%`;
    backToTopBtn.classList.toggle('visible', scrollY > 400);
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Initialize session state on startup
  checkSession();
  handleRouting();
});