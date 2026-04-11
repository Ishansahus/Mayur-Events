/* ============================================================
   Mayur Events — Upgraded Script
   ============================================================ */
(function () {
    'use strict';

    /* ── Scroll-triggered animations ── */
    function initReveal() {
        var elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
        if (!elements.length) return;

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

        elements.forEach(function (el) { observer.observe(el); });
    }

    /* ── Sticky header shrink ── */
    function initHeader() {
        var header = document.querySelector('.site-header');
        if (!header) return;

        var shrinkAt = 40;
        var ticking = false;

        function updateHeaderState() {
            if (window.scrollY > shrinkAt) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
            ticking = false;
        }

        function onScroll() {
            if (!ticking) {
                window.requestAnimationFrame(updateHeaderState);
                ticking = true;
            }
        }

        updateHeaderState();
        window.addEventListener('scroll', onScroll, { passive: true });
    }

    /* ── Mobile Navigation ── */
    function initMobileNav() {
        var toggle = document.querySelector('.nav-toggle');
        var mobileNav = document.querySelector('.mobile-nav');
        var backdrop = document.querySelector('.mobile-nav-backdrop');
        var closeBtn = document.querySelector('.mobile-nav-close');

        if (!toggle || !mobileNav) return;

        function openNav() {
            mobileNav.classList.add('open');
            toggle.classList.add('open');
            toggle.setAttribute('aria-expanded', 'true');
            document.body.style.overflow = 'hidden';
        }

        function closeNav() {
            mobileNav.classList.remove('open');
            toggle.classList.remove('open');
            toggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        }

        toggle.addEventListener('click', function () {
            var isOpen = mobileNav.classList.contains('open');
            if (isOpen) { closeNav(); } else { openNav(); }
        });

        if (backdrop) backdrop.addEventListener('click', closeNav);
        if (closeBtn) closeBtn.addEventListener('click', closeNav);

        // Close on Escape key
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && mobileNav.classList.contains('open')) closeNav();
        });

        // Close when a link is clicked
        var mobileLinks = mobileNav.querySelectorAll('a');
        mobileLinks.forEach(function (link) {
            link.addEventListener('click', closeNav);
        });
    }

    /* ── Testimonial Carousel ── */
    function initTestimonials() {
        var reviewQuote = document.querySelector('[data-review-quote]');
        var reviewName = document.querySelector('[data-review-name]');
        var reviewRole = document.querySelector('[data-review-role]');
        var reviewButtons = document.querySelectorAll('[data-review-nav]');

        if (!reviewQuote || !reviewName || !reviewRole || !reviewButtons.length) return;

        var reviews = [
            {
                quote: 'Mayur Events handled our wedding beautifully. The decor, guest coordination, and overall flow were smooth from start to finish.',
                name: 'Priya & Nitin',
                role: 'Wedding Clients'
            },
            {
                quote: 'They turned our sangeet night into a full celebration. The lighting, music setup, and stage energy were exactly what we imagined.',
                name: 'Rhea & Kunal',
                role: 'Sangeet Celebration'
            },
            {
                quote: 'Our engagement felt elegant and completely stress-free. Their team managed guests, timing, and decor details with real care.',
                name: 'Aarav & Meera',
                role: 'Engagement Clients'
            },
            {
                quote: 'We trusted Mayur Events for our annual corporate evening, and they delivered a polished experience that impressed every guest and partner.',
                name: 'Skyline Buildcon',
                role: 'Corporate Gala Event'
            },
            {
                quote: 'The birthday setup looked premium, colorful, and perfectly planned. Every small detail was handled, so we could just enjoy the day.',
                name: 'Neha Sharma',
                role: 'Birthday Celebration'
            }
        ];

        var activeReviewIndex = Math.floor(Math.random() * reviews.length);

        function renderReview(index) {
            var item = reviews[index];

            reviewQuote.classList.remove('is-changing');
            reviewName.classList.remove('is-changing');
            reviewRole.classList.remove('is-changing');

            window.requestAnimationFrame(function () {
                reviewQuote.textContent = item.quote;
                reviewName.textContent = item.name;
                reviewRole.textContent = item.role;

                reviewQuote.classList.add('is-changing');
                reviewName.classList.add('is-changing');
                reviewRole.classList.add('is-changing');
            });
        }

        reviewButtons.forEach(function (button) {
            button.addEventListener('click', function () {
                var direction = button.getAttribute('data-review-nav');
                if (direction === 'next') {
                    activeReviewIndex = (activeReviewIndex + 1) % reviews.length;
                } else {
                    activeReviewIndex = (activeReviewIndex - 1 + reviews.length) % reviews.length;
                }
                renderReview(activeReviewIndex);
            });
        });

        renderReview(activeReviewIndex);
    }

    /* ── FAQ Accordion ── */
    function initFAQ() {
        var faqTriggers = document.querySelectorAll('[data-faq-trigger]');
        if (!faqTriggers.length) return;

        faqTriggers.forEach(function (trigger) {
            trigger.addEventListener('click', function () {
                var answer = trigger.nextElementSibling;
                var isExpanded = trigger.getAttribute('aria-expanded') === 'true';

                if (!answer) return;

                trigger.setAttribute('aria-expanded', String(!isExpanded));
                answer.hidden = isExpanded;
            });
        });
    }

    /* ── Contact Form → WhatsApp ── */
    function initContactForm() {
        var forms = document.querySelectorAll('.contact-form');
        forms.forEach(function (form) {
            form.addEventListener('submit', function (event) {
                event.preventDefault();

                var formData = new FormData(form);
                var name      = (formData.get('name') || '').toString().trim();
                var email     = (formData.get('email') || '').toString().trim();
                var phone     = (formData.get('phone') || '').toString().trim();
                var eventType = (formData.get('eventType') || '').toString().trim();
                var city      = (formData.get('city') || '').toString().trim();
                var details   = (formData.get('details') || '').toString().trim();

                var parts = ['New inquiry from Mayur Events website:', ''];
                if (name)      parts.push('Name: ' + name);
                if (email)     parts.push('Email: ' + email);
                if (phone)     parts.push('Phone: ' + phone);
                if (eventType) parts.push('Event Type: ' + eventType);
                if (city)      parts.push('City: ' + city);
                if (details)   parts.push('Details: ' + details);

                var whatsappUrl = 'https://wa.me/917017000659?text=' + encodeURIComponent(parts.join('\n'));
                window.open(whatsappUrl, '_blank', 'noopener');
            });
        });
    }

    /* ── Parallax Hero (transform-based, glitch-free) ── */
    function initParallax() {
        var heroBg = document.querySelector('.hero::before');
        // We can't access ::before in JS, so target the hero element itself
        // and move the background layer using a CSS variable
        var hero = document.querySelector('.hero');
        if (!hero) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        if (window.matchMedia('(max-width: 900px)').matches) return;

        // Inject a style that uses the CSS custom property for the parallax offset
        var styleEl = document.getElementById('parallax-style');
        if (!styleEl) {
            styleEl = document.createElement('style');
            styleEl.id = 'parallax-style';
            document.head.appendChild(styleEl);
        }

        var ticking = false;
        function updateParallax() {
            var scrolled = window.scrollY;
            var heroHeight = hero.offsetHeight;
            if (scrolled > heroHeight) { ticking = false; return; }
            var offset = scrolled * 0.3;
            // Shift the ::before pseudo-element via its translateY
            styleEl.textContent = '.hero::before { transform: translateY(' + offset + 'px); }';
            ticking = false;
        }

        window.addEventListener('scroll', function () {
            if (!ticking) {
                window.requestAnimationFrame(updateParallax);
                ticking = true;
            }
        }, { passive: true });
    }

    /* ── Button hover ripple ── */
    function initButtonRipples() {
        document.querySelectorAll('.btn').forEach(function (btn) {
            btn.addEventListener('click', function (e) {
                var rect = btn.getBoundingClientRect();
                var ripple = document.createElement('span');
                ripple.style.cssText = [
                    'position:absolute',
                    'border-radius:50%',
                    'background:rgba(255,255,255,0.3)',
                    'transform:scale(0)',
                    'animation:ripple 0.5s linear',
                    'pointer-events:none',
                    'width:80px',
                    'height:80px',
                    'left:' + (e.clientX - rect.left - 40) + 'px',
                    'top:' + (e.clientY - rect.top - 40) + 'px'
                ].join(';');

                btn.style.position = 'relative';
                btn.style.overflow = 'hidden';
                btn.appendChild(ripple);
                setTimeout(function () { ripple.remove(); }, 520);
            });
        });

        if (!document.getElementById('ripple-style')) {
            var style = document.createElement('style');
            style.id = 'ripple-style';
            style.textContent = '@keyframes ripple{to{transform:scale(3);opacity:0}}';
            document.head.appendChild(style);
        }
    }

    /* ── Gallery Lightbox ── */
    function initLightbox() {
        var galleryCards = document.querySelectorAll('.gallery-card');
        if (!galleryCards.length) return;

        var lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.innerHTML = '<div class="lightbox-content"><img src="" alt=""><button class="lightbox-close" aria-label="Close">&times;</button></div>';
        document.body.appendChild(lightbox);

        var lbImage = lightbox.querySelector('img');
        var lbClose = lightbox.querySelector('.lightbox-close');

        galleryCards.forEach(function(card) {
            card.addEventListener('click', function() {
                var img = card.querySelector('img');
                if (img) {
                    lbImage.src = img.src;
                    lightbox.classList.add('active');
                    document.body.style.overflow = 'hidden'; // prevent background scrolling
                }
            });
        });

        function closeLightbox() {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }

        lbClose.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox) closeLightbox();
        });
        
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && lightbox.classList.contains('active')) closeLightbox();
        });
    }

    /* ── Scroll Progress Bar ── */
    function initScrollProgress() {
        var bar = document.getElementById('scroll-progress');
        if (!bar) return;
        var ticking = false;
        function updateProgress() {
            var scrollTop = window.scrollY;
            var docHeight = document.documentElement.scrollHeight - window.innerHeight;
            var pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
            bar.style.width = pct + '%';
            ticking = false;
        }
        window.addEventListener('scroll', function() {
            if (!ticking) {
                window.requestAnimationFrame(updateProgress);
                ticking = true;
            }
        }, { passive: true });
    }

    /* ── Hero Mouse Tilt ── */
    function initHeroTilt() {
        var hero = document.getElementById('hero-section');
        var tilt = document.getElementById('hero-tilt');
        if (!hero || !tilt) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        if (window.matchMedia('(max-width: 900px)').matches) return;

        tilt.style.transition = 'transform 0.15s ease-out';
        tilt.style.willChange = 'transform';

        hero.addEventListener('mousemove', function(e) {
            var rect = hero.getBoundingClientRect();
            var cx = rect.left + rect.width / 2;
            var cy = rect.top + rect.height / 2;
            var dx = (e.clientX - cx) / (rect.width / 2);
            var dy = (e.clientY - cy) / (rect.height / 2);
            // Subtle 4-degree max tilt
            var rx = -dy * 4;
            var ry =  dx * 4;
            tilt.style.transform = 'perspective(900px) rotateX(' + rx + 'deg) rotateY(' + ry + 'deg) translateZ(6px)';
        });
        hero.addEventListener('mouseleave', function() {
            tilt.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0)';
        });
    }

    /* ── Animated Stats Counter ── */
    function initStatsCounter() {
        var statNums = document.querySelectorAll('.stat-num[data-target]');
        if (!statNums.length) return;

        function animateCount(el) {
            var target = parseInt(el.getAttribute('data-target'), 10);
            var duration = 1800;
            var startTime = null;
            function easeOutQuart(t) { return 1 - Math.pow(1 - t, 4); }
            function step(timestamp) {
                if (!startTime) startTime = timestamp;
                var progress = Math.min((timestamp - startTime) / duration, 1);
                el.textContent = Math.floor(easeOutQuart(progress) * target);
                if (progress < 1) window.requestAnimationFrame(step);
                else el.textContent = target;
            }
            window.requestAnimationFrame(step);
        }

        var observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    animateCount(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        statNums.forEach(function(el) { observer.observe(el); });
    }

    /* ── Testimonials Carousel ── */
    function initTestimonialCarousel() {
        var track = document.getElementById('testiTrack');
        var prevBtn = document.getElementById('testiPrev');
        var nextBtn = document.getElementById('testiNext');
        var dotsContainer = document.getElementById('testiDots');
        if (!track || !prevBtn || !nextBtn) return;

        var slides = Array.from(track.querySelectorAll('.testi-slide'));
        var total = slides.length;
        var current = 0;
        var autoTimer = null;
        var touchStartX = 0;

        // Build dots
        if (dotsContainer) {
            slides.forEach(function(_, i) {
                var dot = document.createElement('button');
                dot.className = 'testi-dot' + (i === 0 ? ' active' : '');
                dot.setAttribute('aria-label', 'Go to testimonial ' + (i + 1));
                dot.addEventListener('click', function() { goTo(i); resetAuto(); });
                dotsContainer.appendChild(dot);
            });
        }

        function updateDots() {
            if (!dotsContainer) return;
            Array.from(dotsContainer.querySelectorAll('.testi-dot')).forEach(function(d, i) {
                d.classList.toggle('active', i === current);
            });
        }

        function goTo(idx) {
            current = (idx + total) % total;
            track.style.transform = 'translateX(-' + (current * 100) + '%)';
            updateDots();
        }

        prevBtn.addEventListener('click', function() { goTo(current - 1); resetAuto(); });
        nextBtn.addEventListener('click', function() { goTo(current + 1); resetAuto(); });

        // Keyboard
        document.addEventListener('keydown', function(e) {
            if (e.key === 'ArrowLeft') { goTo(current - 1); resetAuto(); }
            if (e.key === 'ArrowRight') { goTo(current + 1); resetAuto(); }
        });

        // Touch swipe
        track.addEventListener('touchstart', function(e) {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });
        track.addEventListener('touchend', function(e) {
            var diff = touchStartX - e.changedTouches[0].screenX;
            if (Math.abs(diff) > 40) {
                goTo(diff > 0 ? current + 1 : current - 1);
                resetAuto();
            }
        }, { passive: true });

        // Auto-advance
        function startAuto() {
            autoTimer = setInterval(function() { goTo(current + 1); }, 4500);
        }
        function resetAuto() {
            clearInterval(autoTimer);
            startAuto();
        }

        startAuto();
        updateDots();
    }

    /* ── Init all ── */
    initScrollProgress();
    initHeader();
    initMobileNav();
    initReveal();
    initFAQ();
    initContactForm();
    initParallax();
    initButtonRipples();
    initLightbox();
    initHeroTilt();
    initStatsCounter();
    initTestimonialCarousel();

})();

