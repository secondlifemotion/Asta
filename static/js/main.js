document.addEventListener('DOMContentLoaded', () => {
    // Initialize AOS
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            once: true,
            offset: 100
        });
    }

    // Ken Burns trigger
    setTimeout(() => {
        const heroImg = document.querySelector('.ken-burns');
        if (heroImg) heroImg.classList.add('active');
    }, 100);

    // Typewriter Effect
    const typewriterElement = document.getElementById('typewriter-text');
    if (typewriterElement) {
        try {
            const words = JSON.parse(typewriterElement.getAttribute('data-words'));
            let wordIndex = 0;
            let charIndex = 0;
            let isDeleting = false;
            
            function type() {
                const currentWord = words[wordIndex] || "";
                
                if (isDeleting) {
                    typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
                    charIndex--;
                } else {
                    typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
                    charIndex++;
                }

                let typingSpeed = isDeleting ? 50 : 100;

                if (!isDeleting && charIndex === currentWord.length) {
                    typingSpeed = 2000; // Pause at end of word
                    isDeleting = true;
                } else if (isDeleting && charIndex === 0) {
                    isDeleting = false;
                    wordIndex = (wordIndex + 1) % words.length;
                    typingSpeed = 500; // Pause before new word
                }

                setTimeout(type, typingSpeed);
            }
            if (words && words.length > 0) {
                setTimeout(type, 500);
            }
        } catch (e) {
            console.error("Error parsing typewriter words", e);
        }
    }

    // Mobile Menu Toggle
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenu) {
        mobileMenu.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileMenu.classList.toggle('open');
        });
    }

    // Smooth Scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            navLinks.classList.remove('active'); // close menu on click
            const target = document.querySelector(this.getAttribute('href'));
            if(target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // Stats Counter Animation
    const statsSection = document.getElementById('stats');
    if (statsSection) {
        const counters = document.querySelectorAll('.stat-number');
        const animationFrames = new Map();

        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                // Fade in and start counting
                statsSection.classList.add('in-view');
                
                counters.forEach((counter, index) => {
                    cancelAnimationFrame(animationFrames.get(index));
                    const target = +counter.getAttribute('data-target');
                    const duration = 2000; // ms
                    const increment = target / (duration / 16);
                    let current = 0;
                    counter.classList.remove('plus');

                    const updateCounter = () => {
                        current += increment;
                        if (current < target) {
                            counter.innerText = Math.ceil(current);
                            animationFrames.set(index, requestAnimationFrame(updateCounter));
                        } else {
                            counter.innerText = target;
                            counter.classList.add('plus');
                        }
                    };
                    updateCounter();
                });
            } else {
                // Fade out and reset logic
                statsSection.classList.remove('in-view');
                counters.forEach((counter, index) => {
                    cancelAnimationFrame(animationFrames.get(index));
                    counter.innerText = "0";
                    counter.classList.remove('plus');
                });
            }
        }, { threshold: 0.2 });

        observer.observe(statsSection);
    }
});
