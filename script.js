/* Interactive Logic & Animations - Utkarsh Raj Portfolio */

document.addEventListener('DOMContentLoaded', () => {
  initSpotlight();
  initTypewriter();
  initNavbar();
  initIntersectionObserver();
  initContactForm();
  initCanvasParticles();
  initCertAccordion();
  initCertLightbox();
});

/* 1. Mouse Spotlight Glow Effect */
function initSpotlight() {
  const spotlight = document.querySelector('.spotlight');
  if (!spotlight) return;
  
  window.addEventListener('mousemove', (e) => {
    spotlight.style.setProperty('--mouse-x', `${e.clientX}px`);
    spotlight.style.setProperty('--mouse-y', `${e.clientY}px`);
  });
}

/* 2. Typewriter Effect for Hero */
function initTypewriter() {
  const roles = [
    "Computer Science Engineer",
    "B.Tech CSE Student (3rd Year)",
    "Backend Developer",
    "Problem Solver"
  ];
  
  const roleEl = document.querySelector('.hero-role');
  if (!roleEl) return;
  
  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let typingSpeed = 100;
  
  function type() {
    const currentRole = roles[roleIdx];
    
    if (isDeleting) {
      // Deleting characters
      roleEl.textContent = currentRole.substring(0, charIdx - 1);
      charIdx--;
      typingSpeed = 50;
    } else {
      // Adding characters
      roleEl.textContent = currentRole.substring(0, charIdx + 1);
      charIdx++;
      typingSpeed = 100;
    }
    
    // Switch states
    if (!isDeleting && charIdx === currentRole.length) {
      // Pause at end of word
      typingSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      typingSpeed = 500; // Pause before next word
    }
    
    setTimeout(type, typingSpeed);
  }
  
  // Start typewriter
  setTimeout(type, 1000);
}

/* 3. Sticky Navbar & Mobile Toggle */
function initNavbar() {
  const header = document.querySelector('header');
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  
  // Scrolled header background
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
  
  // Mobile hamburger menu toggle
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      navLinks.classList.toggle('active');
      
      // Toggle menu icon text (using simplified fallback since we don't assume icon libs)
      if (navLinks.classList.contains('active')) {
        menuBtn.innerHTML = '✕';
      } else {
        menuBtn.innerHTML = '☰';
      }
    });
    
    // Close menu when clicking link
    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuBtn.innerHTML = '☰';
      });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!navLinks.contains(e.target) && !menuBtn.contains(e.target)) {
        navLinks.classList.remove('active');
        menuBtn.innerHTML = '☰';
      }
    });
  }
}

/* 4. Scroll Intersection Observer for Active Nav Link */
function initIntersectionObserver() {
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-links a');
  
  const options = {
    root: null,
    rootMargin: '-30% 0px -60% 0px', // Trigger when section is in viewport center
    threshold: 0
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, options);
  
  sections.forEach(section => observer.observe(section));
}

/* 5. Contact Form Mock Submit & Toast Notifications */
function initContactForm() {
  const form = document.querySelector('.contact-form');
  if (!form) return;
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get fields
    const name = form.querySelector('input[type="text"]').value;
    const email = form.querySelector('input[type="email"]').value;
    const message = form.querySelector('textarea').value;
    
    if (!name || !email || !message) {
      showToast("Please fill in all fields.");
      return;
    }
    
    // Show mock success message
    showToast(`Thank you, ${name}! Your message has been sent successfully.`);
    form.reset();
  });
}

function showToast(message) {
  // Create toast container if not exists
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  
  // Create toast element
  const toast = document.createElement('div');
  toast.className = 'toast toast-success';
  toast.innerHTML = `
    <span style="color: #00f5ff; font-weight: bold;">✔</span>
    <span>${message}</span>
  `;
  
  container.appendChild(toast);
  
  // Animate in
  setTimeout(() => {
    toast.classList.add('show');
  }, 100);
  
  // Remove toast after 4s
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      toast.remove();
    }, 400);
  }, 4000);
}

/* 6. Interactive Canvas Particle Background */
function initCanvasParticles() {
  const canvas = document.getElementById('canvas-particles');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  let particles = [];
  let mouse = { x: null, y: null, radius: 150 };
  
  // Resize canvas
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initParticles();
  }
  
  // Track mouse coordinates
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
  
  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });
  
  window.addEventListener('resize', resizeCanvas);
  
  // Particle Class
  class Particle {
    constructor(x, y, vx, vy, size, color) {
      this.x = x;
      this.y = y;
      this.vx = vx;
      this.vy = vy;
      this.size = size;
      this.color = color;
      this.baseOpacity = Math.random() * 0.3 + 0.1;
    }
    
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.fill();
    }
    
    update() {
      // Attraction to mouse
      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < mouse.radius) {
          const force = (mouse.radius - distance) / mouse.radius;
          const forceX = (dx / distance) * force * 0.5;
          const forceY = (dy / distance) * force * 0.5;
          
          this.vx += forceX;
          this.vy += forceY;
        }
      }
      
      // Speed limit
      const speed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
      const maxSpeed = 1.5;
      if (speed > maxSpeed) {
        this.vx = (this.vx / speed) * maxSpeed;
        this.vy = (this.vy / speed) * maxSpeed;
      }
      
      // Position update
      this.x += this.vx;
      this.y += this.vy;
      
      // Friction
      this.vx *= 0.98;
      this.vy *= 0.98;
      
      // Keep within bounds
      if (this.x < 0 || this.x > canvas.width) {
        this.vx = -this.vx;
        this.x = Math.max(0, Math.min(this.x, canvas.width));
      }
      if (this.y < 0 || this.y > canvas.height) {
        this.vy = -this.vy;
        this.y = Math.max(0, Math.min(this.y, canvas.height));
      }
    }
  }
  
  // Populate particles array
  function initParticles() {
    particles = [];
    // Adjust density based on screen size
    const numberOfParticles = Math.min(Math.floor((canvas.width * canvas.height) / 20000), 60);
    
    for (let i = 0; i < numberOfParticles; i++) {
      const size = Math.random() * 2 + 1;
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const vx = (Math.random() - 0.5) * 0.5;
      const vy = (Math.random() - 0.5) * 0.5;
      // alternate cyan and purple colors
      const color = i % 2 === 0 ? 'rgba(0, 245, 255, 0.4)' : 'rgba(189, 94, 255, 0.3)';
      
      particles.push(new Particle(x, y, vx, vy, size, color));
    }
  }
  
  // Draw connection lines
  function drawLines() {
    const maxDistance = 110;
    const maxDistSq = maxDistance * maxDistance;
    
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const distSq = dx * dx + dy * dy;
        
        if (distSq < maxDistSq) {
          const distance = Math.sqrt(distSq);
          // Opacity decreases with distance
          const opacity = (1 - (distance / maxDistance)) * 0.15;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0, 245, 255, ${opacity})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
  }
  
  // Animation Loop
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    
    drawLines();
    requestAnimationFrame(animate);
  }
  
  // Start canvas
  resizeCanvas();
  animate();
}

/* 7. Certifications Accordion Toggle */
function initCertAccordion() {
  const certItems = document.querySelectorAll('.cert-item');
  certItems.forEach(item => {
    const header = item.querySelector('.cert-header');
    header.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Collapse all other items
      certItems.forEach(otherItem => {
        otherItem.classList.remove('active');
        const details = otherItem.querySelector('.cert-details');
        details.style.maxHeight = null;
      });
      
      // Toggle current item
      if (!isActive) {
        item.classList.add('active');
        const details = item.querySelector('.cert-details');
        // Set max-height dynamically to trigger smooth css transition
        details.style.maxHeight = details.scrollHeight + "px";
      }
    });
  });
  
  // Automatically open the first certificate on load for visual hint
  if (certItems.length > 0) {
    setTimeout(() => {
      certItems[0].classList.add('active');
      const details = certItems[0].querySelector('.cert-details');
      details.style.maxHeight = details.scrollHeight + "px";
    }, 500);
  }
}

/* 8. Certificate Lightbox Modal Zoom */
function initCertLightbox() {
  const lightbox = document.getElementById('cert-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const closeBtn = document.querySelector('.lightbox-close');
  const thumbnails = document.querySelectorAll('.cert-thumbnail-wrapper');
  
  if (!lightbox || !lightboxImg || !closeBtn) return;
  
  thumbnails.forEach(wrapper => {
    wrapper.addEventListener('click', (e) => {
      e.stopPropagation(); // Stop accordion from toggling when clicking thumbnail
      const img = wrapper.querySelector('.cert-thumbnail');
      lightbox.style.display = 'block';
      lightboxImg.src = img.src;
      lightboxCaption.textContent = img.alt;
    });
  });
  
  closeBtn.addEventListener('click', () => {
    lightbox.style.display = 'none';
  });
  
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target === closeBtn) {
      lightbox.style.display = 'none';
    }
  });
  
  // Support close on ESC key
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.style.display === 'block') {
      lightbox.style.display = 'none';
    }
  });
}
