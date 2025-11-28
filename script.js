// ===========================================
// DOM ELEMENTS
// ===========================================
const app = document.getElementById('app');
const signInButton = document.getElementById('sign-in-button');
const signOutButton = document.getElementById('sign-out-button');
// const timeElements = document.querySelectorAll('.time'); // ELIMINADO
const background = document.getElementById('app-background');

// ===========================================
// APP STATES
// ===========================================
const AppState = {
  LoggedOut: 'logged-out',
  LoggingIn: 'logging-in',
  VerifyingLogIn: 'verifying-log-in',
  LoggedIn: 'logged-in'
};

// ===========================================
// TIME FUNCTIONS // ELIMINADAS
// ===========================================
// function formatTime(date) { ... }
// function updateTime() { ... }


// ===========================================
// STATE MANAGEMENT
// ===========================================
function setState(state) {
  Object.values(AppState).forEach(s => app.classList.remove(s));
  app.classList.add(state);
}

function handleSignIn() {
  setState(AppState.LoggingIn);
  
  setTimeout(() => {
    setState(AppState.VerifyingLogIn);
    
    setTimeout(() => {
      setState(AppState.LoggedIn);
      
      // Scroll suave al contenido después de login
      setTimeout(() => {
        window.scrollTo({
          top: document.getElementById('app-menu-content-wrapper').offsetTop - 20,
          behavior: 'smooth'
        });
      }, 300);
    }, 1000);
  }, 500);
}

function handleSignOut() {
  setState(AppState.LoggedOut);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===========================================
// BACKGROUND CLICK
// ===========================================
function setupBackgroundClick() {
  background.addEventListener('click', () => {
    if (app.classList.contains(AppState.LoggedOut)) {
      handleSignIn();
    }
  });
}

// ===========================================
// LAZY LOADING DE IMÁGENES
// ===========================================
function setupLazyLoading() {
  const images = document.querySelectorAll('img[data-src]');
  
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        observer.unobserve(img);
      }
    });
  });
  
  images.forEach(img => imageObserver.observe(img));
}

// ===========================================
// ANIMACIÓN DE SECCIONES AL SCROLL
// ===========================================
function setupScrollAnimations() {
  const sections = document.querySelectorAll('.content-section');
  
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    sectionObserver.observe(section);
  });
}

// ===========================================
// SMOOTH SCROLL PARA NAVEGACIÓN
// ===========================================
function setupSmoothScroll() {
  const navLinks = document.querySelectorAll('.nav-item');
  
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      
      // Si es un enlace a otra página, dejar que funcione normalmente
      if (href.includes('.html')) {
        return;
      }
      
      // Si es un ancla en la misma página
      if (href.startsWith('#')) {
        e.preventDefault();
        const targetId = href;
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
          const offset = 100;
          const elementPosition = targetSection.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - offset;
          
          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }
    });
  });
}

// ===========================================
// DETECCIÓN DE DISPOSITIVO
// ===========================================
function detectDevice() {
  const isMobile = window.innerWidth <= 768;
  const isTablet = window.innerWidth > 768 && window.innerWidth <= 1024;
  
  document.body.classList.toggle('mobile', isMobile);
  document.body.classList.toggle('tablet', isTablet);
  document.body.classList.toggle('desktop', !isMobile && !isTablet);
}

// ===========================================
// OPTIMIZACIÓN DE SCROLL
// ===========================================
let ticking = false;

function onScroll() {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      // Aquí puedes agregar efectos de parallax u otros efectos de scroll
      ticking = false;
    });
    ticking = true;
  }
}

// ===========================================
// MANEJO DE RESIZE
// ===========================================
let resizeTimeout;

function onResize() {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(() => {
    detectDevice();
  }, 250);
}

// ===========================================
// ACCESSIBILITY - KEYBOARD NAVIGATION
// ===========================================
function setupAccessibility() {
  // Navegación con teclado para botones
  const buttons = document.querySelectorAll('button, .nav-item');
  
  buttons.forEach(button => {
    button.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        button.click();
      }
    });
  });
  
  // Trap focus en modales si se implementan en el futuro
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      // Cerrar modal/menú si está abierto
    }
  });
}

// ===========================================
// ERROR HANDLING
// ===========================================
function setupErrorHandling() {
  window.addEventListener('error', (e) => {
    console.error('Ocurrió un error global:', e.message, e);
  });
  
  // Ejemplo de promesa rechazada no manejada
  window.addEventListener('unhandledrejection', (e) => {
    console.error('Promesa rechazada no manejada:', e.reason);
  });
}

// ===========================================
// PERFORMANCE OPTIMIZATION (Throttle/Debounce)
// ===========================================
function optimizePerformance() {
  // Ejemplo: Debounce en resize está en onResize
  // Ejemplo: Throttle en scroll está en onScroll
}

// ===========================================
// STATE PERSISTENCE
// ===========================================
function saveState(state) {
  try {
    localStorage.setItem('portfolioAppState', state);
  } catch (e) {
    console.warn('No se pudo guardar el estado:', e);
  }
}

function loadState() {
  try {
    const savedState = localStorage.getItem('portfolioAppState');
    if (savedState) {
      // Omitir el estado de log-in al cargar para empezar siempre desde 'logged-out' o mantener 'logged-in'
      if (savedState === AppState.LoggedIn) {
        // Asumir que el usuario estaba logged-in y pasarlo directamente
        setState(AppState.LoggedIn);
      } else {
        setState(AppState.LoggedOut);
      }
    } else {
      setState(AppState.LoggedOut);
    }
  } catch (e) {
    console.warn('No se pudo cargar el estado:', e);
  }
}

// ===========================================
// FOOTER CLASS FOR DYNAMIC YEAR
// ===========================================
class SpectacularFooter {
  constructor() {
    this.updateYear();
    this.setupEventListeners();
  }
  
  setupEventListeners() {
    const footerItems = document.querySelectorAll('.footer-item');
    const scrollToTopButton = document.querySelector('.scroll-to-top');
    
    // Efecto hover en items
    footerItems.forEach(item => {
      item.addEventListener('mouseenter', () => {
        const icon = item.querySelector('.footer-item-icon');
        if (icon) {
          icon.style.transform = 'scale(1.2) rotate(10deg)';
        }
      });
      item.addEventListener('mouseleave', () => {
        const icon = item.querySelector('.footer-item-icon');
        if (icon) {
          icon.style.transform = 'scale(1)';
        }
      });
    });
    
    // Scroll to Top
    window.addEventListener('scroll', () => {
      if (window.scrollY > 200) {
        scrollToTopButton.classList.add('visible');
      } else {
        scrollToTopButton.classList.remove('visible');
      }
    }, { passive: true });
    
    scrollToTopButton.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
  
  // Actualizar el año automáticamente
  updateYear() {
    const yearElements = document.querySelectorAll('.current-year');
    const currentYear = new Date().getFullYear();
    
    yearElements.forEach(el => {
      el.textContent = currentYear;
    });
  }
}

// ===========================================
// INITIALIZATION
// ===========================================
function init() {
  // Update time // ELIMINADO
  // updateTime();
  // setInterval(updateTime, 1000);

  // Event listeners principales
  signInButton.addEventListener('click', () => {
    handleSignIn();
    saveState(AppState.LoggedIn);
  });
  signOutButton.addEventListener('click', () => {
    handleSignOut();
    saveState(AppState.LoggedOut);
  });

  // Setup features
  setupBackgroundClick();
  setupSmoothScroll();
  setupScrollAnimations();
  setupLazyLoading();
  setupAccessibility();
  optimizePerformance();
  setupErrorHandling();

  // Detección de dispositivo
  detectDevice();
  window.addEventListener('resize', onResize);
  window.addEventListener('scroll', onScroll, { passive: true });

  // Cargar estado guardado
  loadState();
  console.log('✅ Portafolio inicializado correctamente');
  console.log('📱 Dispositivo detectado:', { mobile: window.innerWidth <= 768, tablet: window.innerWidth > 768 && window.innerWidth <= 1024, desktop: window.innerWidth > 1024 });
}

// ===========================================
// EXECUTE ON LOAD
// ===========================================
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// Inicializar el footer después de init o con DOMContentLoaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    new SpectacularFooter();
  });
} else {
  new SpectacularFooter();
}

// Easter egg: Konami code
(function() {
  const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  let konamiIndex = 0;
  
  document.addEventListener('keydown', (e) => {
    if (e.key === konamiCode[konamiIndex]) {
      konamiIndex++;
      if (konamiIndex === konamiCode.length) {
        activateEasterEgg();
        konamiIndex = 0;
      }
    } else {
      konamiIndex = 0;
    }
  });
  
  function activateEasterEgg() {
    const footer = document.querySelector('.spectacular-footer');
    if (footer) {
      footer.style.animation = 'rainbow 2s linear';
      setTimeout(() => {
        footer.style.animation = '';
      }, 2000);
    }
    console.log('🎉 ¡Easter Egg activado!');
  }
})();

// Agregar animación rainbow al CSS si se activa
const style = document.createElement('style');
style.textContent = `
  @keyframes rainbow {
    0% { filter: hue-rotate(0deg); }
    100% { filter: hue-rotate(360deg); }
  }
`;
document.head.appendChild(style);