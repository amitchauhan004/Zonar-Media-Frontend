document.addEventListener('DOMContentLoaded', function() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
    }
    
    // Initialize all components
    initNavigation();
    initStats();
    initPortfolio();
    initTestimonials();
    initFAQ();
    initContactForm();
    initSmoothScrolling();
    initClientsCarousel();

    // Hide sections by default ONLY if not on collaborate.html
    if (!window.location.pathname.endsWith('collaborate.html')) {
        var whoWeHelpSection = document.getElementById('who-we-help');
        var portfolioSection = document.getElementById('portfolio');
        var pricingSection = document.getElementById('pricing');
        var contactSection = document.getElementById('contact');
        if (whoWeHelpSection) whoWeHelpSection.style.display = 'none';
        // if (portfolioSection) portfolioSection.style.display = 'none'; // Unhide portfolio section
        // if (pricingSection) pricingSection.style.display = 'none'; // Unhide pricing section
        if (contactSection) contactSection.style.display = 'none';

        // --- Always show Short Form and Long Form Content sections ---
        var shortFormSection = document.getElementById('short-form-content');
        var longFormSection = document.getElementById('long-form-content');
        if (shortFormSection) shortFormSection.style.display = 'block';
        if (longFormSection) longFormSection.style.display = 'block';
    }

    // Always show pricing and contact on collaborate.html (in case they were hidden)
    if (window.location.pathname.endsWith('collaborate.html')) {
        var pricingSection = document.getElementById('pricing');
        if (pricingSection) pricingSection.style.display = 'block';
        var contactSection = document.getElementById('contact');
        if (contactSection) contactSection.style.display = 'block';
        // Show portfolio sub-sections as well
        var shortFormSection = document.getElementById('short-form-content');
        if (shortFormSection) shortFormSection.style.display = 'block';
        var longFormSection = document.getElementById('long-form-content');
        if (longFormSection) longFormSection.style.display = 'block';
    }

    // Helper to show only one section
    function showSection(sectionId) {
        // Hide all sections first ONLY if not on collaborate.html
        if (!window.location.pathname.endsWith('collaborate.html')) {
            if (whoWeHelpSection) whoWeHelpSection.style.display = 'none';
            if (portfolioSection) portfolioSection.style.display = 'none';
            // if (pricingSection) pricingSection.style.display = 'none'; // Keep pricing section visible
            if (contactSection) contactSection.style.display = 'none';
            // Hide individual sections
            var contentCreatorsSection = document.getElementById('content-creators');
            var businessesSection = document.getElementById('businesses');
            var agenciesMarketersSection = document.getElementById('agencies-marketers');
            var shortFormSection = document.getElementById('short-form-content');
            var longFormSection = document.getElementById('long-form-content');
            if (contentCreatorsSection) contentCreatorsSection.style.display = 'none';
            if (businessesSection) businessesSection.style.display = 'none';
            if (agenciesMarketersSection) agenciesMarketersSection.style.display = 'none';
            if (shortFormSection) shortFormSection.style.display = 'none';
            if (longFormSection) longFormSection.style.display = 'none';
        }
        // Show the requested section
        var section = document.getElementById(sectionId);
        if (section) section.style.display = 'block';
    }

    // Navbar and Footer click handlers with event delegation
    document.addEventListener('click', function(e) {
        // Check if clicked element is a navigation link, dropdown content link, or any anchor with href starting with #
        const link = e.target.closest('.nav-link, .dropdown-content a, footer a[href^="#"]');
        if (!link) return;
        const href = link.getAttribute('href');
        if (!href || !href.startsWith('#')) return;
        // Remove active class from all nav links first
        document.querySelectorAll('.nav-link').forEach(function(navLink) {
            navLink.classList.remove('active');
        });
        // On collaborate.html, just scroll to section, don't hide/show
        if (window.location.pathname.endsWith('collaborate.html')) {
            e.preventDefault();
            const target = document.getElementById(href.substring(1));
            if (target) {
                window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
                link.classList.add('active');
            }
            return;
        }
        if (href === '#who-we-help') {
            e.preventDefault();
            showSection('who-we-help');
            window.scrollTo({ top: document.getElementById('who-we-help').offsetTop - 80, behavior: 'smooth' });
            // Set active on who-we-help link
            link.classList.add('active');
            console.log('Set active on who-we-help');
        } else if (href === '#content-creators') {
            e.preventDefault();
            showSection('content-creators');
            window.scrollTo({ top: document.getElementById('content-creators').offsetTop - 80, behavior: 'smooth' });
            // Set active on who-we-help parent link
            const parentLink = document.querySelector('.nav-link[href="#who-we-help"]');
            if (parentLink) {
                parentLink.classList.add('active');
                console.log('Set active on who-we-help parent');
            }
        } else if (href === '#businesses') {
            e.preventDefault();
            showSection('businesses');
            window.scrollTo({ top: document.getElementById('businesses').offsetTop - 80, behavior: 'smooth' });
            // Set active on who-we-help parent link
            const parentLink = document.querySelector('.nav-link[href="#who-we-help"]');
            if (parentLink) {
                parentLink.classList.add('active');
                console.log('Set active on who-we-help parent');
            }
        } else if (href === '#agencies-marketers') {
            e.preventDefault();
            showSection('agencies-marketers');
            window.scrollTo({ top: document.getElementById('agencies-marketers').offsetTop - 80, behavior: 'smooth' });
            // Set active on who-we-help parent link
            const parentLink = document.querySelector('.nav-link[href="#who-we-help"]');
            if (parentLink) {
                parentLink.classList.add('active');
                console.log('Set active on who-we-help parent');
            }
        } else if (href === '#portfolio') {
            e.preventDefault();
            showSection('portfolio');
            window.scrollTo({ top: document.getElementById('portfolio').offsetTop - 80, behavior: 'smooth' });
            // Set active on portfolio link
            link.classList.add('active');
            console.log('Set active on portfolio');
        } else if (href === '#short-form-content') {
            e.preventDefault();
            showSection('short-form-content');
            window.scrollTo({ top: document.getElementById('short-form-content').offsetTop - 80, behavior: 'smooth' });
            // Set active on portfolio parent link
            const parentLink = document.querySelector('.nav-link[href="#portfolio"]');
            if (parentLink) {
                parentLink.classList.add('active');
                console.log('Set active on portfolio parent');
            }
        } else if (href === '#long-form-content') {
            e.preventDefault();
            showSection('long-form-content');
            window.scrollTo({ top: document.getElementById('long-form-content').offsetTop - 80, behavior: 'smooth' });
            // Set active on portfolio parent link
            const parentLink = document.querySelector('.nav-link[href="#portfolio"]');
            if (parentLink) {
                parentLink.classList.add('active');
                console.log('Set active on portfolio parent');
            }
        } else if (href === '#pricing') {
            e.preventDefault();
            showSection('pricing');
            window.scrollTo({ top: document.getElementById('pricing').offsetTop - 80, behavior: 'smooth' });
            // Set active on pricing link
            link.classList.add('active');
            console.log('Set active on pricing');
        } else if (href === '#home') {
            // Set active on home link
            link.classList.add('active');
            console.log('Set active on home');
        } else if (href === '#contact') {
            e.preventDefault();
            showSection('contact');
            window.scrollTo({ top: document.getElementById('contact').offsetTop - 80, behavior: 'smooth' });
            // Set active on contact link
            link.classList.add('active');
            console.log('Set active on contact');
        }
    });

    var allServicesLink = document.querySelector('.all-services-link');
    if (allServicesLink) {
        allServicesLink.addEventListener('click', function(e) {
            e.preventDefault();
            var whoWeHelpSection = document.getElementById('who-we-help');
            if (whoWeHelpSection) {
                whoWeHelpSection.style.display = 'block';
                window.scrollTo({ top: whoWeHelpSection.offsetTop - 80, behavior: 'smooth' });
            }
        });
    }

    // FAQ Ask Question Modal logic
    const faqAskBtn = document.getElementById('faq-ask-btn');
    const faqModal = document.getElementById('faq-modal');
    const faqModalClose = document.getElementById('faq-modal-close');
    const faqQuestionForm = document.getElementById('faq-question-form');

    if (faqAskBtn && faqModal && faqModalClose) {
        faqAskBtn.addEventListener('click', function() {
            faqModal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        });
        faqModalClose.addEventListener('click', function() {
            faqModal.style.display = 'none';
            document.body.style.overflow = '';
        });
        window.addEventListener('click', function(event) {
            if (event.target === faqModal) {
                faqModal.style.display = 'none';
                document.body.style.overflow = '';
            }
        });
    }
    if (faqQuestionForm) {
        faqQuestionForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('faq-name').value.trim();
            const email = document.getElementById('faq-email').value.trim();
            const question = document.getElementById('faq-question').value.trim();
            if (!question) {
                showToast('Please enter your question.', 'Question field is required.', 'error');
                return;
            }
            // Simulate submission
            setTimeout(() => {
                showToast('Question Submitted!', 'Thank you for your question. We will get back to you soon!');
                faqQuestionForm.reset();
                faqModal.style.display = 'none';
                document.body.style.overflow = '';
            }, 800);
        });
    }

    // Feedback Modal logic
    const feedbackBtn = document.getElementById('feedback-btn');
    const feedbackModal = document.getElementById('feedback-modal');
    const feedbackModalClose = document.getElementById('feedback-modal-close');
    const feedbackForm = document.getElementById('feedback-form');

    if (feedbackBtn && feedbackModal && feedbackModalClose) {
        feedbackBtn.addEventListener('click', function() {
            feedbackModal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        });
        feedbackModalClose.addEventListener('click', function() {
            feedbackModal.style.display = 'none';
            document.body.style.overflow = '';
        });
        window.addEventListener('click', function(event) {
            if (event.target === feedbackModal) {
                feedbackModal.style.display = 'none';
                document.body.style.overflow = '';
            }
        });
    }
    if (feedbackForm) {
        // Photo preview logic
        const feedbackPhotoInput = document.getElementById('feedback-photo');
        let feedbackPhotoPreview = null;
        if (feedbackPhotoInput) {
            feedbackPhotoPreview = document.createElement('img');
            feedbackPhotoPreview.id = 'feedback-photo-preview';
            feedbackPhotoPreview.style.display = 'none';
            feedbackPhotoPreview.style.maxWidth = '100px';
            feedbackPhotoPreview.style.maxHeight = '100px';
            feedbackPhotoPreview.style.margin = '0.5rem 0 0.5rem 0';
            feedbackPhotoInput.parentNode.appendChild(feedbackPhotoPreview);
            feedbackPhotoInput.addEventListener('change', function(e) {
                const file = e.target.files[0];
                if (file && file.type.startsWith('image/')) {
                    const reader = new FileReader();
                    reader.onload = function(ev) {
                        feedbackPhotoPreview.src = ev.target.result;
                        feedbackPhotoPreview.style.display = 'block';
                    };
                    reader.readAsDataURL(file);
                } else {
                    feedbackPhotoPreview.src = '';
                    feedbackPhotoPreview.style.display = 'none';
                }
            });
        }
        feedbackForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('feedback-name').value.trim();
            const rating = document.getElementById('feedback-rating').value;
            const feedback = document.getElementById('feedback-text').value.trim();
            // No need to process photo for now, just preview
            if (!rating || !feedback) {
                showToast('Please provide a rating and feedback.', 'Please fill in all required fields.', 'error');
                return;
            }
            // Simulate submission
            setTimeout(() => {
                showToast('Feedback Submitted!', 'Thank you for your valuable feedback!');
                feedbackForm.reset();
                if (feedbackPhotoPreview) {
                    feedbackPhotoPreview.src = '';
                    feedbackPhotoPreview.style.display = 'none';
                }
                feedbackModal.style.display = 'none';
                document.body.style.overflow = '';
            }, 800);
        });
    }

    // Footer click handlers (Quick Links & Who We Help)
    document.querySelectorAll('.footer-links a, .footer-services a').forEach(function(link) {
        link.addEventListener('click', function(e) {
            var href = link.getAttribute('href');
            if (href === '#who-we-help') {
                e.preventDefault();
                showSection('who-we-help');
                window.scrollTo({ top: document.getElementById('who-we-help').offsetTop - 80, behavior: 'smooth' });
            } else if (href === '#content-creators') {
                e.preventDefault();
                showSection('content-creators');
                window.scrollTo({ top: document.getElementById('content-creators').offsetTop - 80, behavior: 'smooth' });
            } else if (href === '#businesses') {
                e.preventDefault();
                showSection('businesses');
                window.scrollTo({ top: document.getElementById('businesses').offsetTop - 80, behavior: 'smooth' });
            } else if (href === '#agencies-marketers') {
                e.preventDefault();
                showSection('agencies-marketers');
                window.scrollTo({ top: document.getElementById('agencies-marketers').offsetTop - 80, behavior: 'smooth' });
            } else if (href === '#portfolio') {
                e.preventDefault();
                showSection('portfolio');
                window.scrollTo({ top: document.getElementById('portfolio').offsetTop - 80, behavior: 'smooth' });
            } else if (href === '#short-form-content') {
                e.preventDefault();
                showSection('short-form-content');
                window.scrollTo({ top: document.getElementById('short-form-content').offsetTop - 80, behavior: 'smooth' });
            } else if (href === '#long-form-content') {
                e.preventDefault();
                showSection('long-form-content');
                window.scrollTo({ top: document.getElementById('long-form-content').offsetTop - 80, behavior: 'smooth' });
            } else if (href === '#pricing') {
                e.preventDefault();
                showSection('pricing');
                window.scrollTo({ top: document.getElementById('pricing').offsetTop - 80, behavior: 'smooth' });
            } else if (href === '#contact') {
                e.preventDefault();
                showSection('contact');
                window.scrollTo({ top: document.getElementById('contact').offsetTop - 80, behavior: 'smooth' });
            }
        });
    });

    // Hide dropdown on dropdown-content link click
    document.querySelectorAll('.dropdown-content a').forEach(function(link) {
        link.addEventListener('click', function(e) {
            var dropdown = link.closest('.dropdown');
            if (dropdown) {
                dropdown.classList.add('dropdown-just-clicked');
                setTimeout(function() {
                    dropdown.classList.remove('dropdown-just-clicked');
                }, 400);
            }
            link.blur();
        });
    });
});

// Navigation
function initNavigation() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const dropdowns = document.querySelectorAll('.dropdown');
    
    // Mobile menu toggle
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
    
    // Handle dropdown functionality
    dropdowns.forEach(dropdown => {
        const dropdownLink = dropdown.querySelector('.nav-link');
        const dropdownContent = dropdown.querySelector('.dropdown-content');
        
        dropdownLink.addEventListener('click', (e) => {
            // On mobile, toggle dropdown instead of navigating
            if (window.innerWidth <= 1024) {
                e.preventDefault();
                dropdownContent.style.display = dropdownContent.style.display === 'block' ? 'none' : 'block';
            }
        });
        
        // Close dropdown when clicking on dropdown child links
        const dropdownChildLinks = dropdownContent.querySelectorAll('a');
        dropdownChildLinks.forEach(childLink => {
            childLink.addEventListener('click', () => {
                // Close mobile menu when clicking on dropdown child
                navMenu.classList.remove('active');
                // Close dropdown only on mobile
                if (window.innerWidth <= 1024) {
                    dropdownContent.style.display = 'none';
                }
            });
        });
    });
    
    // On window resize, reset all dropdown-content display for desktop
    window.addEventListener('resize', () => {
        if (window.innerWidth > 1024) {
            document.querySelectorAll('.dropdown-content').forEach(dc => {
                dc.style.display = '';
            });
        }
    });

    // Close mobile menu when clicking on non-dropdown links
    navLinks.forEach(link => {
        // Only close menu if it's not a dropdown parent link
        if (!link.closest('.dropdown')) {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        }
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove('active');
            // Close all dropdowns
            dropdowns.forEach(dropdown => {
                const dropdownContent = dropdown.querySelector('.dropdown-content');
                dropdownContent.style.display = 'none';
            });
        }
    });

    // Active link functionality
    function setActiveLink() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let current = '';
        const scrollPosition = window.pageYOffset + 150; // Add offset for navbar height
        
        // Find the current section
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const sectionBottom = sectionTop + sectionHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                current = section.getAttribute('id');
            }
        });
        
        // Remove active class from all links
        navLinks.forEach(link => {
            link.classList.remove('active');
        });
        
        // Add active class to current link
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            
            if (href && href.startsWith('#')) {
                const targetId = href.substring(1);
                
                if (targetId === current) {
                    link.classList.add('active');
                }
            }
        });
        
        // Handle dropdown parent-child relationships
        const dropdownParents = {
            'content-creators': 'who-we-help',
            'businesses': 'who-we-help', 
            'agencies-marketers': 'who-we-help',
            'short-form-content': 'portfolio',
            'long-form-content': 'portfolio'
        };
        
        // If current section is a dropdown child, activate the parent
        if (dropdownParents[current]) {
            const parentLink = document.querySelector(`.nav-link[href="#${dropdownParents[current]}"]`);
            if (parentLink) {
                parentLink.classList.add('active');
            }
        }
        
        // Special case for home link when at top
        if (scrollPosition < 300) {
            const homeLink = document.querySelector('.nav-link[href="#home"]');
            if (homeLink) {
                navLinks.forEach(link => link.classList.remove('active'));
                homeLink.classList.add('active');
            }
        }
    }
    
    // Add scroll event listener for active link with throttling
    let ticking = false;
    function updateActiveLink() {
        setActiveLink();
        ticking = false;
    }
    
    // Enable active link highlight on all pages including collaborate.html
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(updateActiveLink);
            ticking = true;
        }
    });
    // Set initial active link
    setActiveLink();
}

// Animated Stats Counter
function initStats() {
    const stats = document.querySelectorAll('.stat-number[data-target], .about-stat-number[data-target]');

    function animateStats() {
        stats.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'));
            const increment = target / 50;
            let current = 0;
            stat.textContent = '0+';

            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                stat.textContent = Math.floor(current) + '+';
            }, 30);
        });
    }

    // Intersection Observer for both about and stats sections
    const sections = [document.querySelector('.stats'), document.querySelector('.about')];
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateStats();
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => {
        if (section) observer.observe(section);
    });
}

// Portfolio Filtering
function initPortfolio() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');
            
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Filter portfolio items
            portfolioItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    item.classList.remove('hidden');
                    item.style.animation = 'fadeIn 0.5s ease-out';
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });
}

// Testimonials Carousel
function initTestimonials() {
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.testimonial-prev');
    const nextBtn = document.querySelector('.testimonial-next');
    let currentSlide = 0;
    
    function showSlide(index) {
        // Remove all states
        slides.forEach(slide => {
            slide.classList.remove('active', 'left', 'right');
        });
        dots.forEach(dot => dot.classList.remove('active'));
        
        // Show current slide
        if (slides[index]) {
            slides[index].classList.add('active');
        }
        if (dots[index]) {
            dots[index].classList.add('active');
        }
        // Show left and right slides
        const leftIndex = (index - 1 + slides.length) % slides.length;
        const rightIndex = (index + 1) % slides.length;
        if (slides[leftIndex]) {
            slides[leftIndex].classList.add('left');
        }
        if (slides[rightIndex]) {
            slides[rightIndex].classList.add('right');
        }
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }
    
    function prevSlide() {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    }
    
    // Event listeners
    if (nextBtn) {
        nextBtn.addEventListener('click', nextSlide);
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', prevSlide);
    }
    
    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
        });
    });
    
    // Auto-play testimonials
    setInterval(nextSlide, 5000);
    // Initial state
    showSlide(currentSlide);
}

// FAQ Accordion
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all FAQ items
            faqItems.forEach(faq => faq.classList.remove('active'));
            
            // Open clicked item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

// Contact Form
function initContactForm() {
    const form = document.getElementById('contact-form');
    
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);
            
            // Validate required fields
            if (!data.name || !data.email || !data.message) {
                showToast('Please fill in all required fields.', 'Name, email, and message are required.', 'error');
                return;
            }
            
            // Show loading state
            const submitBtn = form.querySelector('.form-submit');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            
            try {
                // Send data to backend
                const response = await fetch('http://localhost:5000/api/contact', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(data)
                });
                
                const result = await response.json();
                
                if (result.success) {
                    showToast('Message Sent!', result.message);
                    form.reset();
                } else {
                    showToast('Error', result.message, 'error');
                }
            } catch (error) {
                console.error('Error sending form:', error);
                // showToast('Error', 'Failed to send message. Please try again later.', 'error');
            } finally {
                // Reset button state
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        });
    }
}

// Toast notification logic
function showToast(title, message, type = 'success') {
    const toast = document.getElementById('toast');
    
    // Remove any existing type classes
    toast.classList.remove('success', 'error');
    
    // Add the appropriate type class
    toast.classList.add(type);
    
    document.getElementById('toast-title').textContent = title;
    document.getElementById('toast-desc').textContent = message;
    
    // Show the toast
    toast.classList.add('show');
    
    // Clear any existing timeout
    clearTimeout(window._toastTimeout);
    
    // Auto hide after 4 seconds
    window._toastTimeout = setTimeout(() => {
        toast.classList.remove('show');
    }, 4000);
}

function hideToast() {
    const toast = document.getElementById('toast');
    toast.classList.remove('show');
    clearTimeout(window._toastTimeout);
}

// Smooth Scrolling
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            const targetId = link.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Sirf pehli baar animation lagao agar abhi nahi lagi hai
                if (!entry.target.classList.contains('fade-in-animated')) {
                    entry.target.style.animation = 'fadeIn 1.5s ease-out forwards';
                    entry.target.classList.add('fade-in-animated');
                }
            }
        });
    }, observerOptions);
    
    // Observe all sections
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        observer.observe(section);
    });
}

// Initialize scroll animations when DOM is loaded
document.addEventListener('DOMContentLoaded', initScrollAnimations);

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(0, 0, 0, 0.95)';
    } else {
        navbar.style.background = 'rgba(0, 0, 0, 0.8)';
    }
});

// Performance optimization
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

// Optimized scroll handler
const optimizedScrollHandler = debounce(() => {
    const navbar = document.querySelector('.navbar');
    
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(0, 0, 0, 0.95)';
    } else {
        navbar.style.background = 'rgba(0, 0, 0, 0.8)';
    }
}, 10);

window.addEventListener('scroll', optimizedScrollHandler);

// Error handling for external resources
window.addEventListener('error', (e) => {
    console.warn('Resource failed to load:', e.target.src || e.target.href);
});

// Fallback for browsers without Intersection Observer
if (!window.IntersectionObserver) {
    // Fallback implementation for older browsers
    document.addEventListener('DOMContentLoaded', () => {
        const stats = document.querySelectorAll('.stat-number[data-target]');
        stats.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'));
            stat.textContent = target;
        });
    });
}

// Auto-scroll for Clients Carousel
function initClientsCarousel() {
    const list = document.querySelector('.clients-list');
    if (!list) return;
    if (!list.dataset.cloned) {
        const items = Array.from(list.children);
        items.forEach(cl => list.appendChild(cl.cloneNode(true)));
        list.dataset.cloned = 'true';
    }
    const originalCount = list.children.length / 2;
    const item = list.querySelector('.client-item');
    if (!item) return;
    const itemStyle = getComputedStyle(item);
    let gap = 32;
    if (itemStyle && itemStyle.marginRight) {
        gap = parseInt(itemStyle.marginRight) || 32;
    }
    const originalWidth = item.offsetWidth * originalCount + gap * (originalCount - 1);
    let scrollSpeed = 0.5;
    let paused = false;
    let pauseTimeout = null;

    // Button functionality
    const prevBtn = document.querySelector('.clients-prev');
    const nextBtn = document.querySelector('.clients-next');
    const itemScroll = item.offsetWidth + gap;
    function pauseAutoScroll() {
        paused = true;
        clearTimeout(pauseTimeout);
        pauseTimeout = setTimeout(() => { paused = false; }, 800);
    }
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            list.scrollBy({ left: -itemScroll, behavior: 'smooth' });
            pauseAutoScroll();
        });
    }
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            list.scrollBy({ left: itemScroll, behavior: 'smooth' });
            pauseAutoScroll();
        });
    }

    function smoothScroll() {
        if (!paused) {
            list.scrollLeft += scrollSpeed;
            if (list.scrollLeft >= originalWidth + list.offsetWidth) {
                list.scrollLeft -= originalWidth;
            }
        }
        requestAnimationFrame(smoothScroll);
    }
    requestAnimationFrame(smoothScroll);
}

// Utility: Shuffle array and ensure no consecutive same names
function shuffleNoConsecutive(arr) {
    let shuffled;
    let attempts = 0;
    const maxAttempts = 50;
    
    do {
        // Create a copy of the array
        shuffled = arr.slice();
        
        // Fisher-Yates shuffle algorithm
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        
        attempts++;
        
        // Check for consecutive same names
        let hasConsecutive = false;
        for (let i = 1; i < shuffled.length; i++) {
            const currentName = shuffled[i].querySelector('.client-name')?.textContent?.trim();
            const previousName = shuffled[i-1].querySelector('.client-name')?.textContent?.trim();
            
            if (currentName && previousName && currentName === previousName) {
                hasConsecutive = true;
                break;
            }
        }
        
        // Also check for too many duplicates of the same name (max 2 of same name)
        let nameCounts = {};
        for (let item of shuffled) {
            const name = item.querySelector('.client-name')?.textContent?.trim();
            if (name) {
                nameCounts[name] = (nameCounts[name] || 0) + 1;
                if (nameCounts[name] > 2) {
                    hasConsecutive = true;
                    break;
                }
            }
        }
        
        // If no consecutive names and reasonable distribution, break
        if (!hasConsecutive) {
            break;
        }
        
    } while (attempts < maxAttempts);
    
    // If we couldn't find a perfect shuffle, try a different approach
    if (attempts >= maxAttempts) {
        console.log('Could not find perfect shuffle, using alternative method');
        return createBalancedShuffle(arr);
    }
    
    return shuffled;
}

// Alternative method to create a balanced shuffle
function createBalancedShuffle(arr) {
    // Group items by name
    let nameGroups = {};
    arr.forEach(item => {
        const name = item.querySelector('.client-name')?.textContent?.trim();
        if (name) {
            if (!nameGroups[name]) {
                nameGroups[name] = [];
            }
            nameGroups[name].push(item);
        }
    });
    
    // Get unique names
    let uniqueNames = Object.keys(nameGroups);
    
    // Create a balanced array
    let result = [];
    let maxItemsPerName = Math.ceil(arr.length / uniqueNames.length);
    
    // Distribute items evenly
    for (let i = 0; i < maxItemsPerName; i++) {
        for (let name of uniqueNames) {
            if (nameGroups[name][i]) {
                result.push(nameGroups[name][i]);
            }
        }
    }
    
    // Shuffle within each group to avoid consecutive
    for (let i = 1; i < result.length; i++) {
        const currentName = result[i].querySelector('.client-name')?.textContent?.trim();
        const previousName = result[i-1].querySelector('.client-name')?.textContent?.trim();
        
        if (currentName === previousName) {
            // Find a different item to swap with
            for (let j = i + 1; j < result.length; j++) {
                const swapName = result[j].querySelector('.client-name')?.textContent?.trim();
                if (swapName !== currentName && swapName !== previousName) {
                    [result[i], result[j]] = [result[j], result[i]];
                    break;
                }
            }
        }
    }
    
    return result;
}

// Seamless marquee for clients rows with shuffling
function fillMarqueeRows() {
    document.querySelectorAll('.clients-row').forEach(row => {
        const marquee = row.querySelector('.clients-marquee-inner');
        if (!marquee) return;
        // Only fill if not already filled enough
        let originalCards = Array.from(marquee.children).filter(card => !card.classList.contains('marquee-clone'));
        // Shuffle and ensure no consecutive same names
        originalCards = shuffleNoConsecutive(originalCards);
        marquee.innerHTML = '';
        originalCards.forEach(card => marquee.appendChild(card.cloneNode(true)));
        // Measure the width of the original set
        let marqueeDistance = 0;
        if (originalCards.length > 0) {
            const tempDiv = document.createElement('div');
            tempDiv.style.display = 'flex';
            tempDiv.style.visibility = 'hidden';
            originalCards.forEach(card => tempDiv.appendChild(card.cloneNode(true)));
            document.body.appendChild(tempDiv);
            marqueeDistance = tempDiv.offsetWidth;
            document.body.removeChild(tempDiv);
        }
        // Clone until width is at least 2x the row width
        let totalWidth = marquee.scrollWidth;
        const rowWidth = row.offsetWidth;
        let cloneCount = 0;
        while (totalWidth < rowWidth * 2 && cloneCount < 20) { // safety limit
            originalCards.forEach(card => {
                const clone = card.cloneNode(true);
                clone.classList.add('marquee-clone');
                marquee.appendChild(clone);
            });
            totalWidth = marquee.scrollWidth;
            cloneCount++;
        }
        // Set the CSS variable for seamless animation
        marquee.style.setProperty('--marquee-distance', marqueeDistance + 'px');
    });
}

document.addEventListener('DOMContentLoaded', fillMarqueeRows);
window.addEventListener('resize', () => {
    setTimeout(fillMarqueeRows, 200);
});

// Form submission functions
async function submitContactForm(formData, formType = 'contact') {
    try {
        console.log('🚀 Submitting form:', formType, formData);
        
        const response = await fetch('http://localhost:5000/api/contact', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });

        console.log('📡 Response status:', response.status);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        console.log('📨 Response data:', result);

        if (result.success) {
            showToast('Success!', result.message, 'success');
            return true;
        } else {
            showToast('Error!', result.message, 'error');
            return false;
        }
    } catch (error) {
        console.error('❌ Form submission error:', error);
        
        // More specific error messages
        if (error.message.includes('Failed to fetch')) {
            showToast('Connection Error!', 'Cannot connect to server. Please make sure the backend is running.', 'error');
        } else if (error.message.includes('CORS')) {
            showToast('CORS Error!', 'Cross-origin request blocked. Please check server configuration.', 'error');
        } else {
            showToast('Error!', 'Failed to submit form. Please try again.', 'error');
        }
        return false;
    }
}

// Handle main contact form (index.html)
function handleMainContactForm(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = {
        name: form.querySelector('#name').value,
        email: form.querySelector('#email').value,
        phone: form.querySelector('#phone').value || '',
        project: form.querySelector('#project').value || '',
        message: form.querySelector('#message').value
    };

    submitContactForm(formData, 'main-contact').then(success => {
        if (success) {
            form.reset();
        }
    });
}

// Handle collaborate form (collaborate.html)
function handleCollaborateForm(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = {
        name: form.querySelector('#name').value,
        email: form.querySelector('#email').value,
        phone: form.querySelector('#phone').value || '',
        platform: form.querySelector('#platform').value || '',
        projectType: form.querySelector('#project-type').value || '',
        timeline: form.querySelector('#timeline').value || '',
        budget: form.querySelector('#budget').value || '',
        message: form.querySelector('#description').value,
        references: form.querySelector('#references').value || '',
        newsletter: form.querySelector('#newsletter').checked
    };

    // Convert to contact form format
    const contactFormData = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        project: `${formData.projectType} - ${formData.platform}`,
        message: `Project Details:
Platform: ${formData.platform}
Project Type: ${formData.projectType}
Timeline: ${formData.timeline}
Budget: ${formData.budget}
Description: ${formData.message}
References: ${formData.references}
Newsletter Subscription: ${formData.newsletter ? 'Yes' : 'No'}`
    };

    submitContactForm(contactFormData, 'collaborate').then(success => {
        if (success) {
            form.reset();
        }
    });
}

// Handle hiring form (hiring.html)
function handleHiringForm(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = {
        name: `${form.querySelector('#first-name').value} ${form.querySelector('#last-name').value}`,
        email: form.querySelector('#email').value,
        phone: form.querySelector('#phone').value || '',
        position: form.querySelector('#position').value || '',
        experience: form.querySelector('#experience').value || '',
        location: form.querySelector('#location').value || '',
        portfolio: form.querySelector('#portfolio').value || '',
        linkedin: form.querySelector('#linkedin').value || '',
        message: form.querySelector('#cover-letter').value,
        resume: form.querySelector('#resume').files[0]?.name || 'No file uploaded',
        salary: form.querySelector('#salary').value || '',
        availability: form.querySelector('#availability').value || '',
        source: form.querySelector('#source').value || ''
    };

    // Convert to contact form format
    const contactFormData = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        project: `Job Application - ${formData.position}`,
        message: `Job Application Details:
Position: ${formData.position}
Experience: ${formData.experience}
Location: ${formData.location}
Portfolio: ${formData.portfolio}
LinkedIn: ${formData.linkedin}
Cover Letter: ${formData.message}
Resume: ${formData.resume}
Expected Salary: ${formData.salary}
Earliest Start Date: ${formData.availability}
How did you hear about us: ${formData.source}`
    };

    submitContactForm(contactFormData, 'hiring').then(success => {
        if (success) {
            form.reset();
        }
    });
}

// Handle FAQ question form
function handleFAQQuestionForm(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = {
        name: form.querySelector('#faq-name').value,
        email: form.querySelector('#faq-email').value,
        message: form.querySelector('#faq-question').value
    };

    // Convert to contact form format
    const contactFormData = {
        name: formData.name,
        email: formData.email,
        phone: '',
        project: 'FAQ Question',
        message: `FAQ Question from ${formData.name}:
Question: ${formData.message}`
    };

    submitContactForm(contactFormData, 'faq').then(success => {
        if (success) {
            form.reset();
            // Close modal
            const modal = document.getElementById('faq-modal');
            if (modal) {
                modal.style.display = 'none';
            }
        }
    });
}

// Handle feedback form
function handleFeedbackForm(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = {
        name: form.querySelector('#feedback-name').value,
        rating: form.querySelector('#feedback-rating').value,
        message: form.querySelector('#feedback-text').value,
        photo: form.querySelector('#feedback-photo').files[0]?.name || 'No photo uploaded'
    };

    // Convert to contact form format
    const contactFormData = {
        name: formData.name,
        email: 'info@zonarmedia.com',
        phone: '',
        project: 'Client Feedback',
        message: `Client Feedback:
Rating: ${formData.rating}/5
Feedback: ${formData.message}
Photo: ${formData.photo}`
    };

    submitContactForm(contactFormData, 'feedback').then(success => {
        if (success) {
            form.reset();
            // Close modal
            const modal = document.getElementById('feedback-modal');
            if (modal) {
                modal.style.display = 'none';
            }
        }
    });
}

// Portfolio Videos Swiper for mobile devices
document.addEventListener('DOMContentLoaded', function() {
    if (document.querySelector('.portfolio-videos-swiper')) {
        new Swiper('.portfolio-videos-swiper', {
            slidesPerView: 1,
            spaceBetween: 20,
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev'
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true
            },
            loop: true,
            breakpoints: {
                768: {
                    slidesPerView: 2
                },
                1024: {
                    slidesPerView: 3
                }
            }
        });
    }
});

// Quote Modal Logic
document.addEventListener('DOMContentLoaded', function() {
    // Open modal on Free Quote button click
    document.querySelectorAll('.nav-quote, .nav-quote-mobile').forEach(function(btn) {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            document.getElementById('quote-modal').style.display = 'flex';
        });
    });

    // Close modal on X click
    document.getElementById('quote-modal-close').onclick = function() {
        document.getElementById('quote-modal').style.display = 'none';
    };

    // Close modal on outside click
    window.addEventListener('click', function(e) {
        const modal = document.getElementById('quote-modal');
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    // Handle quote form submit with field mapping
    const quoteForm = document.getElementById('quote-form');
    if (quoteForm) {
        quoteForm.onsubmit = function(e) {
            e.preventDefault();
            // Map quote form fields to generic keys
            const data = {
                name: quoteForm.querySelector('[name="quote-name"]')?.value || '',
                email: quoteForm.querySelector('[name="quote-email"]')?.value || '',
                project: quoteForm.querySelector('[name="quote-project"]')?.value || '',
                message: quoteForm.querySelector('[name="quote-details"]')?.value || ''
            };
            fetch('http://localhost:5000/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            })
            .then(res => res.json())
            .then(result => {
                if (result.success) {
                    alert('Thank you! Your quote request has been submitted.');
                    quoteForm.reset();
                    document.getElementById('quote-modal').style.display = 'none';
                } else {
                    alert('Failed to send. Please try again.');
                }
            })
            .catch(() => alert('Server error. Please try again later.'));
        };
    }
});

// Form submission to server function
function sendFormToServer(form, endpoint = 'http://localhost:5000/api/contact') {
    const formData = new FormData(form);
    const data = {};
    formData.forEach((value, key) => {
        data[key] = value;
    });

    fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(res => res.json())
    .then(result => {
        if (result.success) {
            alert('Thank you! Your submission was sent successfully.');
            form.reset();
        } else {
            alert('Failed to send. Please try again.');
        }
    })
    .catch(() => alert('Server error. Please try again later.'));
}

// Attach to all forms
document.addEventListener('DOMContentLoaded', function() {
    // Contact form
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            sendFormToServer(contactForm);
        });
    }

    // Collaborate form (collaborate.html)
    const collaborateForm = document.getElementById('collaborateForm');
    if (collaborateForm) {
        collaborateForm.addEventListener('submit', function(e) {
            e.preventDefault();
            sendFormToServer(collaborateForm);
        });
    }

    // Hiring form (hiring.html)
    const hiringForm = document.getElementById('hiring-form');
    if (hiringForm) {
        hiringForm.addEventListener('submit', function(e) {
            e.preventDefault();
            sendFormToServer(hiringForm);
        });
    }
});