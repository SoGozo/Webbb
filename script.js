// Check for reduced motion preference
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background on scroll with smooth transition - FIXED FOR DARK THEME
let lastScrollY = window.scrollY;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    
    if (currentScrollY > 50) {
        header.style.background = 'rgba(0, 0, 0, 0.95)';
        header.style.boxShadow = '0 1px 3px 0 rgba(59, 130, 246, 0.2)';
    } else {
        header.style.background = 'rgba(0, 0, 0, 0.8)';
        header.style.boxShadow = 'none';
    }
    
    lastScrollY = currentScrollY;
}, { passive: true });

// Intersection Observer for fade-in animations
if (!prefersReducedMotion) {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -80px 0px'
    };

    const fadeInObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Apply fade-in to cards and capability cards
    document.querySelectorAll('.card, .capability-card, .workflow__step').forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s`;
        fadeInObserver.observe(element);
    });

    // Animate section headers
    document.querySelectorAll('.section__header').forEach(header => {
        header.style.opacity = '0';
        header.style.transform = 'translateY(20px)';
        header.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        fadeInObserver.observe(header);
    });
}

// Neural network connections
function drawNeuralConnections() {
    const svg = document.querySelector('.neural-network__connections');
    if (!svg) return;
    
    const inputNodes = document.querySelectorAll('.neural-network__layer--input .neural-network__node');
    const hiddenNodes = document.querySelectorAll('.neural-network__layer--hidden .neural-network__node');
    const outputNodes = document.querySelectorAll('.neural-network__layer--output .neural-network__node');
    
    svg.innerHTML = '';
    
    // Input to hidden connections
    inputNodes.forEach((inputNode) => {
        hiddenNodes.forEach((hiddenNode) => {
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            const inputRect = inputNode.getBoundingClientRect();
            const hiddenRect = hiddenNode.getBoundingClientRect();
            const svgRect = svg.getBoundingClientRect();
            
            line.setAttribute('x1', inputRect.left - svgRect.left + inputRect.width / 2);
            line.setAttribute('y1', inputRect.top - svgRect.top + inputRect.height / 2);
            line.setAttribute('x2', hiddenRect.left - svgRect.left + hiddenRect.width / 2);
            line.setAttribute('y2', hiddenRect.top - svgRect.top + hiddenRect.height / 2);
            line.setAttribute('stroke', '#e2e8f0');
            line.setAttribute('stroke-width', '1.5');
            line.setAttribute('opacity', '0.6');
            
            svg.appendChild(line);
        });
    });
    
    // Hidden to output connections
    hiddenNodes.forEach((hiddenNode) => {
        outputNodes.forEach((outputNode) => {
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            const hiddenRect = hiddenNode.getBoundingClientRect();
            const outputRect = outputNode.getBoundingClientRect();
            const svgRect = svg.getBoundingClientRect();
            
            line.setAttribute('x1', hiddenRect.left - svgRect.left + hiddenRect.width / 2);
            line.setAttribute('y1', hiddenRect.top - svgRect.top + hiddenRect.height / 2);
            line.setAttribute('x2', outputRect.left - svgRect.left + outputRect.width / 2);
            line.setAttribute('y2', outputRect.top - svgRect.top + outputRect.height / 2);
            line.setAttribute('stroke', '#e2e8f0');
            line.setAttribute('stroke-width', '1.5');
            line.setAttribute('opacity', '0.6');
            
            svg.appendChild(line);
        });
    });
}

// Initialize neural network
if (document.querySelector('.neural-network')) {
    window.addEventListener('load', drawNeuralConnections);
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(drawNeuralConnections, 150);
    });
}

// Download button interactions
document.querySelectorAll('.download-card').forEach(btn => {
    btn.addEventListener('click', function() {
        const platform = this.querySelector('.download-card__platform').textContent;
        
        // Add click animation
        this.style.transform = 'scale(0.98)';
        setTimeout(() => {
            this.style.transform = '';
        }, 150);
        
        console.log(`Download initiated for ${platform}`);
        // Replace alert with a more elegant notification in production
        alert(`Starting download for ${platform}`);
    });
});

// Add smooth hover effects to buttons
document.querySelectorAll('.button').forEach(button => {
    button.addEventListener('mouseenter', function() {
        if (!prefersReducedMotion) {
            this.style.transform = 'translateY(-2px)';
        }
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = '';
    });
});

// Performance: Lazy load images if any are added later
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}