/* ============================================
   Xe Nam Viet — Landing Page Scripts
   Lightweight, no dependencies
   ============================================ */

(function () {
    'use strict';

    // --- HEADER SCROLL BEHAVIOR ---
    const header = document.getElementById('site-header');
    const floatingCta = document.getElementById('floating-cta');
    let lastScroll = 0;
    let ticking = false;

    function onScroll() {
        const scrollY = window.scrollY;

        // Header solid background
        if (scrollY > 60) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Floating CTA visibility
        if (scrollY > 600) {
            floatingCta.classList.add('visible');
        } else {
            floatingCta.classList.remove('visible');
        }

        lastScroll = scrollY;
        ticking = false;
    }

    window.addEventListener('scroll', function () {
        if (!ticking) {
            requestAnimationFrame(onScroll);
            ticking = true;
        }
    }, { passive: true });

    // --- MOBILE MENU ---
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function () {
            const isOpen = navLinks.classList.toggle('open');
            menuToggle.classList.toggle('active');
            menuToggle.setAttribute('aria-expanded', isOpen);
            document.body.style.overflow = isOpen ? 'hidden' : '';
        });

        // Close menu on link click
        navLinks.querySelectorAll('.nav-link').forEach(function (link) {
            link.addEventListener('click', function () {
                navLinks.classList.remove('open');
                menuToggle.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            });
        });
    }

    // --- SCROLL REVEAL (Intersection Observer) ---
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -60px 0px'
        });

        revealElements.forEach(function (el) {
            revealObserver.observe(el);
        });
    } else {
        // Fallback: show all
        revealElements.forEach(function (el) {
            el.classList.add('revealed');
        });
    }

    // --- ROUTE LINE ANIMATION ---
    const routeLineFills = document.querySelectorAll('.route-line-fill');

    if (routeLineFills.length && 'IntersectionObserver' in window) {
        const routeObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                    routeObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.5
        });

        routeLineFills.forEach(function (el) {
            routeObserver.observe(el);
        });
    }

    // --- COUNTER ANIMATION ---
    function animateCounter(element) {
        var target = parseInt(element.getAttribute('data-count'), 10);
        var duration = 2000;
        var start = 0;
        var startTime = null;

        function step(timestamp) {
            if (!startTime) startTime = timestamp;
            var progress = Math.min((timestamp - startTime) / duration, 1);
            // Ease out cubic
            var eased = 1 - Math.pow(1 - progress, 3);
            var current = Math.floor(eased * target);

            if (target >= 1000) {
                element.textContent = current.toLocaleString('vi-VN');
            } else {
                element.textContent = current;
            }

            if (progress < 1) {
                requestAnimationFrame(step);
            }
        }

        requestAnimationFrame(step);
    }

    var statNumbers = document.querySelectorAll('.stat-number[data-count]');

    if (statNumbers.length && 'IntersectionObserver' in window) {
        var counterObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.5
        });

        statNumbers.forEach(function (el) {
            counterObserver.observe(el);
        });
    }

    // --- FLEET HORIZONTAL SCROLL (DRAG) ---
    var fleetScroll = document.getElementById('fleet-scroll');

    if (fleetScroll) {
        var isDown = false;
        var startX;
        var scrollLeft;

        fleetScroll.addEventListener('mousedown', function (e) {
            isDown = true;
            startX = e.pageX - fleetScroll.offsetLeft;
            scrollLeft = fleetScroll.scrollLeft;
        });

        fleetScroll.addEventListener('mouseleave', function () {
            isDown = false;
        });

        fleetScroll.addEventListener('mouseup', function () {
            isDown = false;
        });

        fleetScroll.addEventListener('mousemove', function (e) {
            if (!isDown) return;
            e.preventDefault();
            var x = e.pageX - fleetScroll.offsetLeft;
            var walk = (x - startX) * 1.5;
            fleetScroll.scrollLeft = scrollLeft - walk;
        });
    }

    // --- SMOOTH SCROLL FOR ANCHOR LINKS ---
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            var targetId = this.getAttribute('href');
            if (targetId === '#') return;

            var targetEl = document.querySelector(targetId);
            if (targetEl) {
                e.preventDefault();
                var headerHeight = header.offsetHeight;
                var targetPosition = targetEl.getBoundingClientRect().top + window.scrollY - headerHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- INITIAL STATE ---
    onScroll();

})();
