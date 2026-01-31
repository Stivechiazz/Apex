$(document).ready(function() {
    // ====== NAVIGATION SCROLL EFFECT ======
    $(window).scroll(function() {
        // Navbar background on scroll
        if ($(window).scrollTop() > 50) {
            $('#main-nav').addClass('scrolled');
        } else {
            $('#main-nav').removeClass('scrolled');
        }
        
        // Active nav link on scroll
        const scrollPos = $(document).scrollTop() + 100;
        $('nav a').each(function() {
            const currLink = $(this);
            const refElement = $(currLink.attr('href'));
            if (refElement.length && refElement.position().top <= scrollPos && 
                refElement.position().top + refElement.height() > scrollPos) {
                $('nav a').removeClass('active');
                currLink.addClass('active');
            }
        });
        
        // Scroll progress bar
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        $('.scroll-progress').css('width', scrolled + '%');
        
        // Back to top button
        if ($(window).scrollTop() > 300) {
            $('.back-to-top').addClass('visible');
        } else {
            $('.back-to-top').removeClass('visible');
        }
    });
    
    // ====== SMOOTH SCROLLING ======
    $('a[href*="#"]').on('click', function(e) {
        if (this.hash !== '') {
            e.preventDefault();
            const hash = this.hash;
            $('html, body').animate({
                scrollTop: $(hash).offset().top - 80
            }, 800);
        }
    });
    
    // ====== STATISTICS COUNTER ======
    function animateCounter() {
        $('.stat-number').each(function() {
            const $this = $(this);
            const countTo = $this.attr('data-count');
            const duration = 2000; // 2 seconds
            
            $({ countNum: $this.text() }).animate({
                countNum: countTo
            }, {
                duration: duration,
                easing: 'swing',
                step: function() {
                    $this.text(Math.floor(this.countNum));
                },
                complete: function() {
                    $this.text(this.countNum);
                }
            });
        });
    }
    
    // Trigger counter when element is in viewport
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter();
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) {
        counterObserver.observe(heroStats);
    }
    
    // ====== PORTFOLIO FILTER ======
    $('.filter-btn').on('click', function() {
        // Remove active class from all buttons
        $('.filter-btn').removeClass('active');
        // Add active class to clicked button
        $(this).addClass('active');
        
        const filterValue = $(this).attr('data-filter');
        
        if (filterValue === 'all') {
            $('.portfolio-item').fadeIn(300);
        } else {
            $('.portfolio-item').hide();
            $(`.portfolio-item[data-category="${filterValue}"]`).fadeIn(300);
        }
    });
    
    // ====== OWL CAROUSELS ======
    // Testimonials Carousel
    $('.testimonial-carousel').owlCarousel({
        loop: true,
        margin: 30,
        nav: true,
        dots: false,
        autoplay: true,
        autoplayTimeout: 5000,
        autoplayHoverPause: true,
        responsive: {
            0: { items: 1 },
            768: { items: 2 },
            1200: { items: 3 }
        },
        navText: [
            '<i class="fas fa-chevron-left"></i>',
            '<i class="fas fa-chevron-right"></i>'
        ]
    });
    
    // Clients Carousel
    $('.client-carousel').owlCarousel({
        loop: true,
        margin: 30,
        nav: false,
        dots: true,
        autoplay: true,
        autoplayTimeout: 3000,
        autoplayHoverPause: true,
        responsive: {
            0: { items: 2 },
            576: { items: 3 },
            768: { items: 4 },
            1200: { items: 6 }
        }
    });
    
    // ====== CONTACT FORM SUBMISSION ======
    $('#contactForm').on('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = $('#name').val();
        const email = $('#email').val();
        const subject = $('#subject').val();
        const message = $('#message').val();
        
        // Simple validation
        if (!name || !email || !subject || !message) {
            alert('Please fill in all fields');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address');
            return;
        }
        
        // Here you would normally send the form data to your server
        // For now, we'll just show a success message
        alert('Thank you for your message! We will get back to you soon.');
        $(this).trigger('reset');
    });
    
    // ====== HERO VIDEO CONTROLS ======
    const heroVideo = document.getElementById('hero-video');
    if (heroVideo) {
        // Set playback rate for smoothness
        heroVideo.playbackRate = 0.8;
        
        // Ensure video plays on mobile
        heroVideo.addEventListener('loadedmetadata', function() {
            heroVideo.muted = true;
            heroVideo.play().catch(function(error) {
                console.log('Video autoplay failed:', error);
            });
        });
    }
    
    // ====== SCROLL REVEAL ANIMATIONS ======
    function animateOnScroll() {
        const elements = document.querySelectorAll('.service-card, .portfolio-card, .testimonial-card, .info-item');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    }
    
    // Set initial styles for animated elements
    const animatedElements = document.querySelectorAll('.service-card, .portfolio-card, .testimonial-card, .info-item');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    // Run on scroll and on load
    $(window).on('scroll', animateOnScroll);
    animateOnScroll();
    
    // ====== CURRENT YEAR IN FOOTER ======
    $('#currentYear').text(new Date().getFullYear());
    
    // ====== MOBILE MENU CLOSE ON CLICK ======
    $('.navbar-nav a').on('click', function() {
        $('.navbar-collapse').collapse('hide');
    });
    
    // ====== LAZY LOADING IMAGES ======
    if ('loading' in HTMLImageElement.prototype) {
        // Browser supports lazy loading natively
        const images = document.querySelectorAll('img[loading="lazy"]');
        images.forEach(img => {
            img.src = img.dataset.src;
        });
    } else {
        // Fallback for browsers that don't support lazy loading
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
        document.body.appendChild(script);
    }
    
    // ====== PAGE LOAD ANIMATION ======
    $(window).on('load', function() {
        $('.loader-wrapper').fadeOut('slow');
    });
});