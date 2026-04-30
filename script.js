document.addEventListener("DOMContentLoaded", () => {
    // 1. ADVANCED LOADER
    const loader = document.getElementById("loader");
    const progressText = document.querySelector(".progress-text");
    const progressFill = document.querySelector(".progress-fill");
    
    let progress = 0;
    const updateLoader = setInterval(() => {
        // Random increment for a fast, dynamic count to 100
        progress += Math.floor(Math.random() * 10) + 2; 
        if(progress > 100) progress = 100;
        
        if (progressText && progressFill) {
            progressText.textContent = progress + "%";
            progressFill.style.width = progress + "%";
        }

        if (progress === 100) {
            clearInterval(updateLoader);
            completeLoader();
        }
    }, 50);

    function completeLoader() {
        gsap.to(loader, {
            yPercent: -100,
            duration: 1.2,
            ease: "power4.inOut",
            delay: 0.3,
            onComplete: () => {
                loader.style.display = 'none';
                initAnimations();
            }
        });
    }

    // 2. CUSTOM CURSOR
    const cursor = document.querySelector('.custom-cursor');
    if(cursor && window.innerWidth > 968) {
        document.addEventListener('mousemove', e => {
            gsap.to(cursor, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.2,
                ease: "power2.out"
            });
        });

        // Hover effects on links/buttons
        const interactables = document.querySelectorAll('a, button, .port-item, .faq-q');
        interactables.forEach(el => {
            el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
            el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
        });
    }

    // 3. GSAP SCROLL ANIMATIONS
    function initAnimations() {
        gsap.registerPlugin(ScrollTrigger);

        // Hero Init
        const heroTitle = document.querySelector(".hero-title");
        if(heroTitle) {
            gsap.fromTo(heroTitle, 
                { y: 80, opacity: 0 }, 
                { y: 0, opacity: 1, duration: 1.2, ease: "power3.out" }
            );
        }
        
        const heroSub = document.querySelector(".hero-subtitle");
        if(heroSub) {
            gsap.fromTo(heroSub, 
                { y: 40, opacity: 0 }, 
                { y: 0, opacity: 1, duration: 1, delay: 0.2, ease: "power3.out" }
            );
        }

        // Staggered reveals for cards/grids
        const grids = document.querySelectorAll('.services-grid, .stats-grid, .portfolio-grid');
        grids.forEach(grid => {
            const items = grid.children;
            gsap.fromTo(items,
                { y: 60, opacity: 0 },
                {
                    scrollTrigger: {
                        trigger: grid,
                        start: "top 85%"
                    },
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.15,
                    ease: "power2.out"
                }
            );
        });

        // Basic GS-Reveal classes
        const reveals = document.querySelectorAll(".gs-reveal");
        reveals.forEach(el => {
            gsap.fromTo(el,
                { y: 50, opacity: 0 },
                {
                    scrollTrigger: { trigger: el, start: "top 85%" },
                    y: 0, opacity: 1, duration: 1, ease: "power2.out"
                }
            );
        });
        
        // Timeline animations
        const timeItems = document.querySelectorAll('.timeline-item');
        timeItems.forEach((item, index) => {
            gsap.fromTo(item, 
                { x: index % 2 === 0 ? -50 : 50, opacity: 0 },
                {
                    scrollTrigger: { trigger: item, start: "top 85%" },
                    x: 0, opacity: 1, duration: 0.8, ease: "power3.out"
                }
            );
        });
    }

    // 4. FAQ ACCORDION LOGIC
    const faqs = document.querySelectorAll('.faq-item');
    faqs.forEach(faq => {
        const q = faq.querySelector('.faq-q');
        if(q) {
            q.addEventListener('click', () => {
                // Close others
                faqs.forEach(item => {
                    if(item !== faq) item.classList.remove('active');
                });
                faq.classList.toggle('active');
            });
        }
    });

    // 5. ACTIVE NAV LINK
    const currentPath = window.location.pathname.split("/").pop() || "index.html";
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        if(link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        }
    });
});
