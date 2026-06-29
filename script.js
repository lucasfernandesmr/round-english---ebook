/* JavaScript: Interactive Elements & Scroll Behavior */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Sticky Navbar styling on scroll
    const navbar = document.getElementById('navbar');
    const heroSection = document.getElementById('hero');
    
    const handleScrollEffects = () => {
        const scrollPosition = window.scrollY;
        
        // Toggle header scrolled class
        if (scrollPosition > 20) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // 2. Floating CTA Button visibility trigger (Show past the hero section)
        const floatingCta = document.getElementById('floating-cta');
        if (heroSection) {
            const heroHeight = heroSection.offsetHeight;
            if (scrollPosition > heroHeight - 100) {
                floatingCta.classList.add('visible');
            } else {
                floatingCta.classList.remove('visible');
            }
        }
    };
    
    window.addEventListener('scroll', handleScrollEffects);
    handleScrollEffects(); // Call immediately on page load
    
    // 3. Scroll-driven animations using IntersectionObserver
    const animationObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: Stop observing after animation is fired once
                // animationObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15, // Trigger when 15% of the element is visible
        rootMargin: '0px 0px -50px 0px' // Offset trigger point slightly from bottom of screen
    });
    
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(element => {
        animationObserver.observe(element);
    });
    
    // 4. Interactive Accordion FAQ
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const isExpanded = question.getAttribute('aria-expanded') === 'true';
            const answer = question.nextElementSibling;
            
            // Toggle current question
            question.setAttribute('aria-expanded', !isExpanded);
            
            if (!isExpanded) {
                // Open answer
                answer.hidden = false;
                answer.style.maxHeight = answer.scrollHeight + 'px';
            } else {
                // Close answer
                answer.style.maxHeight = '0px';
                // Delay hiding element until transition completes
                setTimeout(() => {
                    if (question.getAttribute('aria-expanded') === 'false') {
                        answer.hidden = true;
                    }
                }, 300);
            }
            
            // Optional: Accordion behavior - close other open FAQ items
            faqQuestions.forEach(otherQuestion => {
                if (otherQuestion !== question && otherQuestion.getAttribute('aria-expanded') === 'true') {
                    otherQuestion.setAttribute('aria-expanded', 'false');
                    const otherAnswer = otherQuestion.nextElementSibling;
                    otherAnswer.style.maxHeight = '0px';
                    setTimeout(() => {
                        if (otherQuestion.getAttribute('aria-expanded') === 'false') {
                            otherAnswer.hidden = true;
                        }
                    }, 300);
                }
            });
        });
    });
    
    // 5. Accessible Keyboard Navigation helper for FAQ Accordions
    faqQuestions.forEach(question => {
        question.addEventListener('keydown', (e) => {
            if (e.key === ' ' || e.key === 'Enter') {
                e.preventDefault();
                question.click();
            }
        });
    });

    // 6. Smooth Scroll for anchor links (fallback/extra protection)
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Focus target for screen readers
                targetElement.setAttribute('tabindex', '-1');
                targetElement.focus({ preventScroll: true });
                
                // Update URL hash without jumping
                history.pushState(null, null, targetId);
            }
        });
    });
});
