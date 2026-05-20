// ===== GLOBAL VARIABLES =====
let currentLanguage = 'es';
let isRotating = false;
let rotationAngle = 0;
let zoomLevel = 1;

// ===== DOM CONTENT LOADED =====
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// ===== INITIALIZE APP =====
function initializeApp() {
    setupMobileMenu();
    setupLanguageToggle();
    setupServiceCards();
    setupGalleryFilter();
    setupGalleryModal();
    setup3DModel();
    setupContactForm();
    setupScrollAnimations();
    setupSmoothScroll();
}

// ===== MOBILE MENU =====
function setupMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu a');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }
}

// ===== LANGUAGE TOGGLE =====
function setupLanguageToggle() {
    const langButtons = document.querySelectorAll('.lang-btn');
    
    langButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            switchLanguage(lang);
            
            langButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
}

function switchLanguage(lang) {
    currentLanguage = lang;
    const elements = document.querySelectorAll('[data-es][data-pt]');
    
    elements.forEach(element => {
        const text = element.getAttribute(`data-${lang}`);
        if (text) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = text;
            } else {
                element.textContent = text;
            }
        }
    });
}

// ===== SERVICE CARDS INTERACTION =====
function setupServiceCards() {
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        const learnMoreBtn = card.querySelector('.learn-more');
        
        learnMoreBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const serviceNum = card.getAttribute('data-service');
            showServiceDetails(serviceNum);
        });

        // Add hover effect
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
}

function showServiceDetails(serviceNum) {
    const messages = {
        'es': {
            '1': 'Mantenimiento Industrial: Optimizamos sus procesos industriales aplicando la metodología Kaizen para mejora continua.',
            '2': 'Mejora de Procesos: Implementamos sistemas eficientes que reducen costos y aumentan la productividad.',
            '3': 'Automatización: Integramos tecnología de punta para automat izar operaciones y mejorar la eficiencia.',
            '4': 'Gestión de Proyectos: Planificamos y ejecutamos proyectos con metodologías ágiles y resultados medibles.',
            '5': 'Capacitación: Formamos equipos de trabajo en metodologías de mejora continua y lean manufacturing.',
            '6': 'Auditorías: Evaluamos procesos actuales para identificar oportunidades de mejora y optimización.'
        },
        'pt': {
            '1': 'Manutenção Industrial: Otimizamos seus processos industriais aplicando a metodologia Kaizen para melhoria contínua.',
            '2': 'Melhoria de Processos: Implementamos sistemas eficientes que reduzem custos e aumentam a produtividade.',
            '3': 'Automação: Integramos tecnologia de ponta para automatizar operações e melhorar a eficiência.',
            '4': 'Gestão de Projetos: Planejamos e executamos projetos com metodologias ágeis e resultados mensuráveis.',
            '5': 'Capacitação: Formamos equipes de trabalho em metodologias de melhoria contínua e lean manufacturing.',
            '6': 'Auditorias: Avaliamos processos atuais para identificar oportunidades de melhoria e otimização.'
        }
    };

    const message = messages[currentLanguage][serviceNum];
    alert(message);
}

// ===== GALLERY FILTER =====
function setupGalleryFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');
            
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            filterGalleryItems(filter, galleryItems);
        });
    });
}

function filterGalleryItems(filter, items) {
    items.forEach(item => {
        const category = item.getAttribute('data-category');
        
        if (filter === 'all' || category === filter) {
            item.style.display = 'block';
            item.style.animation = 'fadeInUp 0.5s ease';
        } else {
            item.style.display = 'none';
        }
    });
}

// ===== GALLERY MODAL =====
function setupGalleryModal() {
    const modal = document.getElementById('galleryModal');
    const modalImg = document.getElementById('modalImage');
    const modalCaption = document.getElementById('modalCaption');
    const closeModal = document.querySelector('.close-modal');
    const viewButtons = document.querySelectorAll('.view-btn');

    viewButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const galleryItem = btn.closest('.gallery-item');
            const img = galleryItem.querySelector('img');
            const title = galleryItem.querySelector('h3').textContent;
            const description = galleryItem.querySelector('p').textContent;

            modal.style.display = 'block';
            modalImg.src = img.src;
            modalCaption.innerHTML = `<h3>${title}</h3><p>${description}</p>`;
        });
    });

    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}

// ===== 3D MODEL SETUP =====
function setup3DModel() {
    const canvas = document.getElementById('model-canvas');
    const ctx = canvas.getContext('2d');
    
    // Set canvas size
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Setup controls
    setupModelControls();
    
    // Start rendering
    render3DModel(ctx);
}

function resizeCanvas() {
    const canvas = document.getElementById('model-canvas');
    const container = document.getElementById('canvas-container');
    
    canvas.width = container.offsetWidth;
    canvas.height = container.offsetHeight;
}

function setupModelControls() {
    const rotateBtn = document.getElementById('rotate-btn');
    const zoomInBtn = document.getElementById('zoom-in-btn');
    const zoomOutBtn = document.getElementById('zoom-out-btn');
    const resetBtn = document.getElementById('reset-btn');

    rotateBtn.addEventListener('click', () => {
        isRotating = !isRotating;
        rotateBtn.innerHTML = isRotating ? 
            '<i class="fas fa-pause"></i> <span data-es="Pausar" data-pt="Pausar">Pausar</span>' : 
            '<i class="fas fa-sync-alt"></i> <span data-es="Rotar" data-pt="Girar">Rotar</span>';
        
        // Update language
        switchLanguage(currentLanguage);
    });

    zoomInBtn.addEventListener('click', () => {
        zoomLevel = Math.min(zoomLevel + 0.2, 3);
    });

    zoomOutBtn.addEventListener('click', () => {
        zoomLevel = Math.max(zoomLevel - 0.2, 0.5);
    });

    resetBtn.addEventListener('click', () => {
        isRotating = false;
        rotationAngle = 0;
        zoomLevel = 1;
        rotateBtn.innerHTML = '<i class="fas fa-sync-alt"></i> <span data-es="Rotar" data-pt="Girar">Rotar</span>';
        switchLanguage(currentLanguage);
    });
}

function render3DModel(ctx) {
    const canvas = ctx.canvas;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Create gradient background
    const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, Math.max(canvas.width, canvas.height) / 2);
    gradient.addColorStop(0, 'rgba(26, 115, 232, 0.1)');
    gradient.addColorStop(1, 'rgba(52, 168, 83, 0.1)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Update rotation
    if (isRotating) {
        rotationAngle += 0.02;
    }
    
    // Draw 3D cube
    draw3DCube(ctx, centerX, centerY, 100 * zoomLevel, rotationAngle);
    
    // Continue animation
    requestAnimationFrame(() => render3DModel(ctx));
}

function draw3DCube(ctx, centerX, centerY, size, rotation) {
    const cos = Math.cos(rotation);
    const sin = Math.sin(rotation);
    
    // Define cube vertices
    const vertices = [
        [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], // Back face
        [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]      // Front face
    ];
    
    // Project 3D points to 2D
    const projected = vertices.map(vertex => {
        const x = vertex[0] * cos - vertex[2] * sin;
        const z = vertex[0] * sin + vertex[2] * cos;
        const y = vertex[1];
        
        return [
            centerX + x * size,
            centerY + y * size,
            z
        ];
    });
    
    // Define faces
    const faces = [
        [0, 1, 2, 3], // Back
        [4, 7, 6, 5], // Front
        [0, 4, 5, 1], // Bottom
        [2, 6, 7, 3], // Top
        [0, 3, 7, 4], // Left
        [1, 5, 6, 2]  // Right
    ];
    
    const colors = [
        'rgba(26, 115, 232, 0.8)',
        'rgba(52, 168, 83, 0.8)',
        'rgba(251, 188, 4, 0.8)',
        'rgba(234, 67, 53, 0.8)',
        'rgba(156, 39, 176, 0.8)',
        'rgba(255, 152, 0, 0.8)'
    ];
    
    // Sort faces by z-depth
    const facesWithDepth = faces.map((face, index) => {
        const avgZ = face.reduce((sum, vertexIndex) => sum + projected[vertexIndex][2], 0) / face.length;
        return { face, color: colors[index], depth: avgZ };
    });
    
    facesWithDepth.sort((a, b) => a.depth - b.depth);
    
    // Draw faces
    facesWithDepth.forEach(({ face, color }) => {
        ctx.beginPath();
        ctx.moveTo(projected[face[0]][0], projected[face[0]][1]);
        
        for (let i = 1; i < face.length; i++) {
            ctx.lineTo(projected[face[i]][0], projected[face[i]][1]);
        }
        
        ctx.closePath();
        ctx.fillStyle = color;
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.lineWidth = 2;
        ctx.stroke();
    });
}

// ===== CONTACT FORM =====
function setupContactForm() {
    const form = document.getElementById('contactForm');
    const formStatus = document.querySelector('.form-status');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = new FormData(form);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            message: formData.get('message')
        };

        // Show loading state
        const submitBtn = form.querySelector('.submit-btn');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span data-es="Enviando..." data-pt="Enviando...">Enviando...</span>';
        submitBtn.disabled = true;

        try {
            // Simulate form submission (replace with actual email service)
            await simulateEmailSend(data);
            
            showFormStatus('success', currentLanguage === 'es' ? 
                '¡Mensaje enviado exitosamente! Te contactaremos pronto.' : 
                'Mensagem enviada com sucesso! Entraremos em contato em breve.');
            
            form.reset();
        } catch (error) {
            showFormStatus('error', currentLanguage === 'es' ? 
                'Error al enviar el mensaje. Por favor, intenta nuevamente.' : 
                'Erro ao enviar mensagem. Por favor, tente novamente.');
        } finally {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    });
}

async function simulateEmailSend(data) {
    // This is a simulation. In a real application, you would:
    // 1. Use a service like EmailJS, Formspree, or Netlify Forms
    // 2. Send to your backend API
    // 3. Use a serverless function
    
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Simulate success (90% of the time)
            if (Math.random() > 0.1) {
                console.log('Email would be sent to: technobonal@gmail.com');
                console.log('Form data:', data);
                resolve();
            } else {
                reject(new Error('Simulated network error'));
            }
        }, 2000);
    });
}

function showFormStatus(type, message) {
    const formStatus = document.querySelector('.form-status');
    formStatus.className = `form-status ${type}`;
    formStatus.textContent = message;
    formStatus.style.display = 'block';
    
    setTimeout(() => {
        formStatus.style.display = 'none';
    }, 5000);
}

// ===== SCROLL ANIMATIONS =====
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.service-card, .gallery-item, .info-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        observer.observe(el);
    });
}

// ===== SMOOTH SCROLL =====
function setupSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            const targetId = link.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== HEADER SCROLL EFFECT =====
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = 'var(--white)';
        header.style.backdropFilter = 'none';
    }
});

// ===== UTILITY FUNCTIONS =====
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ===== PERFORMANCE OPTIMIZATIONS =====
// Debounce resize events
window.addEventListener('resize', debounce(() => {
    resizeCanvas();
}, 250));

// Preload images
function preloadImages() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading
document.addEventListener('DOMContentLoaded', preloadImages);

// ===== ERROR HANDLING =====
window.addEventListener('error', (e) => {
    console.error('JavaScript Error:', e.error);
    // In production, you might want to send this to an error tracking service
});

// ===== ACCESSIBILITY IMPROVEMENTS =====
document.addEventListener('keydown', (e) => {
    // Close modal with Escape key
    if (e.key === 'Escape') {
        const modal = document.getElementById('galleryModal');
        if (modal.style.display === 'block') {
            modal.style.display = 'none';
        }
    }
});

// Focus management for modal
function trapFocus(element) {
    const focusableElements = element.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    element.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            if (e.shiftKey) {
                if (document.activeElement === firstElement) {
                    lastElement.focus();
                    e.preventDefault();
                }
            } else {
                if (document.activeElement === lastElement) {
                    firstElement.focus();
                    e.preventDefault();
                }
            }
        }
    });
}

// ===== CONSOLE WELCOME MESSAGE =====
console.log(`
🚀 Kaizen São Paulo - Landing Page
📧 Contact: technobonal@gmail.com
🌟 Mejora Continua | Melhoria Contínua
`);

// Made with Bob
