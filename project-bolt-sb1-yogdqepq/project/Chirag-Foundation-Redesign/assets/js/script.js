/**
 * Disha For India Foundation
 * Main JavaScript File
 */

(function() {
    'use strict';

    // DOM Ready
    document.addEventListener('DOMContentLoaded', function() {
        initPreloader();
        initNavigation();
        initAOS();
        initCounters();
        initBackToTop();
        initCountdown();
        initImpactCalculator();
        initStoryFilters();
        initResourceFilters();
        initContactForm();
        initNewsletterForm();
        initVolunteerForm();
        initSmoothScroll();
        initNavbarScroll();
        initCareerGuidance();
    });

    /**
     * Preloader
     */
    function initPreloader() {
        const preloader = document.getElementById('preloader');
        if (preloader) {
            window.addEventListener('load', function() {
                setTimeout(function() {
                    preloader.classList.add('loaded');
                }, 500);
            });

            // Fallback: hide preloader after 3 seconds
            setTimeout(function() {
                preloader.classList.add('loaded');
            }, 3000);
        }
    }

    /**
     * Navigation
     */
    function initNavigation() {
        const navbar = document.getElementById('mainNav');
        if (!navbar) return;

        // Handle dropdown on hover for desktop
        if (window.innerWidth > 991) {
            const dropdowns = navbar.querySelectorAll('.dropdown');
            dropdowns.forEach(function(dropdown) {
                dropdown.addEventListener('mouseenter', function() {
                    const toggle = this.querySelector('.dropdown-toggle');
                    const menu = this.querySelector('.dropdown-menu');
                    if (toggle && menu) {
                        toggle.setAttribute('aria-expanded', 'true');
                        menu.classList.add('show');
                    }
                });

                dropdown.addEventListener('mouseleave', function() {
                    const toggle = this.querySelector('.dropdown-toggle');
                    const menu = this.querySelector('.dropdown-menu');
                    if (toggle && menu) {
                        toggle.setAttribute('aria-expanded', 'false');
                        menu.classList.remove('show');
                    }
                });
            });
        }

        // Close mobile menu on link click
        const navLinks = navbar.querySelectorAll('.nav-link:not(.dropdown-toggle)');
        const navbarCollapse = navbar.querySelector('.navbar-collapse');

        navLinks.forEach(function(link) {
            link.addEventListener('click', function() {
                if (navbarCollapse.classList.contains('show')) {
                    const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                    if (bsCollapse) {
                        bsCollapse.hide();
                    }
                }
            });
        });
    }

    /**
     * Navbar Scroll Effect
     */
    function initNavbarScroll() {
        const navbar = document.getElementById('mainNav');
        if (!navbar) return;

        function handleScroll() {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }

        window.addEventListener('scroll', handleScroll);
        handleScroll(); // Check on load
    }

    /**
     * Initialize AOS (Animate On Scroll)
     */
    function initAOS() {
        if (typeof AOS !== 'undefined') {
            AOS.init({
                duration: 800,
                easing: 'ease-out',
                once: true,
                offset: 100,
                delay: 0
            });
        }
    }

    /**
     * Animated Counters
     */
    function initCounters() {
        const counters = document.querySelectorAll('.counter, [data-count]');

        if (counters.length === 0) return;

        const observerOptions = {
            threshold: 0.5,
            rootMargin: '0px'
        };

        const counterObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    animateCounter(counter);
                    counterObserver.unobserve(counter);
                }
            });
        }, observerOptions);

        counters.forEach(function(counter) {
            counterObserver.observe(counter);
        });
    }

    function animateCounter(element) {
        const target = parseInt(element.getAttribute('data-target') || element.getAttribute('data-count') || element.textContent);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        function updateCounter() {
            current += step;
            if (current < target) {
                element.textContent = formatNumber(Math.floor(current));
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = formatNumber(target);
            }
        }

        updateCounter();
    }

    function formatNumber(num) {
        if (num >= 1000) {
            return num.toLocaleString('en-IN');
        }
        return num;
    }

    /**
     * Back to Top Button
     */
    function initBackToTop() {
        const backToTop = document.getElementById('backToTop');
        if (!backToTop) return;

        window.addEventListener('scroll', function() {
            if (window.scrollY > 300) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });

        backToTop.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    /**
     * Event Countdown Timer
     */
    function initCountdown() {
        // Featured event countdown
        const countdownElements = {
            days: document.getElementById('countdownDays'),
            hours: document.getElementById('countdownHours'),
            mins: document.getElementById('countdownMins'),
            secs: document.getElementById('countdownSecs'),
            feDays: document.getElementById('feDays'),
            feHours: document.getElementById('feHours'),
            feMinutes: document.getElementById('feMinutes'),
            feSeconds: document.getElementById('feSeconds')
        };

        // Check if any countdown exists
        const hasCountdown = Object.values(countdownElements).some(el => el !== null);
        if (!hasCountdown) return;

        // Set event date (June 25, 2025)
        const eventDate = new Date('2025-06-25T10:00:00').getTime();

        function updateCountdown() {
            const now = new Date().getTime();
            const distance = eventDate - now;

            if (distance < 0) {
                // Event has passed
                Object.values(countdownElements).forEach(function(el) {
                    if (el) el.textContent = '00';
                });
                return;
            }

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            if (countdownElements.days) countdownElements.days.textContent = pad(days);
            if (countdownElements.hours) countdownElements.hours.textContent = pad(hours);
            if (countdownElements.mins) countdownElements.mins.textContent = pad(minutes);
            if (countdownElements.secs) countdownElements.secs.textContent = pad(seconds);
            if (countdownElements.feDays) countdownElements.feDays.textContent = pad(days);
            if (countdownElements.feHours) countdownElements.feHours.textContent = pad(hours);
            if (countdownElements.feMinutes) countdownElements.feMinutes.textContent = pad(minutes);
            if (countdownElements.feSeconds) countdownElements.feSeconds.textContent = pad(seconds);
        }

        function pad(num) {
            return num < 10 ? '0' + num : num;
        }

        updateCountdown();
        setInterval(updateCountdown, 1000);
    }

    /**
     * Impact Calculator
     */
    function initImpactCalculator() {
        const amountButtons = document.querySelectorAll('.amount-btn');
        const customAmountInput = document.getElementById('customAmount');
        const booksCount = document.getElementById('booksCount');
        const mealsCount = document.getElementById('mealsCount');
        const clothesCount = document.getElementById('clothesCount');
        const trainingCount = document.getElementById('trainingCount');

        if (amountButtons.length === 0) return;

        function updateImpact(amount) {
            if (!amount || amount < 100) amount = 2500;

            // Impact calculations
            const books = Math.floor(amount / 500);
            const meals = Math.floor(amount / 100);
            const clothes = Math.floor(amount / 250);
            const training = Math.floor(amount / 2500);

            if (booksCount) booksCount.textContent = books;
            if (mealsCount) mealsCount.textContent = meals;
            if (clothesCount) clothesCount.textContent = clothes;
            if (trainingCount) trainingCount.textContent = training;
        }

        // Initialize with default
        updateImpact(2500);

        // Amount button clicks
        amountButtons.forEach(function(btn) {
            btn.addEventListener('click', function() {
                amountButtons.forEach(function(b) {
                    b.classList.remove('active');
                });
                this.classList.add('active');

                const amount = parseInt(this.getAttribute('data-amount'));
                updateImpact(amount);

                if (customAmountInput) customAmountInput.value = '';
            });
        });

        // Custom amount input
        if (customAmountInput) {
            customAmountInput.addEventListener('input', function() {
                const amount = parseInt(this.value) || 0;
                if (amount >= 100) {
                    amountButtons.forEach(function(b) {
                        b.classList.remove('active');
                    });
                    updateImpact(amount);
                }
            });
        }
    }

    /**
     * Story Filters
     */
    function initStoryFilters() {
        const filterButtons = document.querySelectorAll('.filter-btn[data-filter]');
        const storyItems = document.querySelectorAll('.story-grid-item, .story-card');

        if (filterButtons.length === 0 || storyItems.length === 0) return;

        filterButtons.forEach(function(btn) {
            btn.addEventListener('click', function() {
                const filter = this.getAttribute('data-filter');

                // Update active button
                filterButtons.forEach(function(b) {
                    b.classList.remove('active');
                });
                this.classList.add('active');

                // Filter items
                storyItems.forEach(function(item) {
                    const category = item.getAttribute('data-category');

                    if (filter === 'all' || category === filter) {
                        item.style.display = '';
                        item.style.animation = 'fadeIn 0.5s ease';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }

    /**
     * Resource Filters
     */
    function initResourceFilters() {
        const filterButtons = document.querySelectorAll('.filter-options .filter-btn');
        const resourceItems = document.querySelectorAll('.resource-card');
        const searchInput = document.getElementById('resourceSearch');

        if (filterButtons.length === 0) return;

        function filterResources() {
            const activeFilter = document.querySelector('.filter-options .filter-btn.active');
            const filter = activeFilter ? activeFilter.getAttribute('data-filter') : 'all';
            const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';

            resourceItems.forEach(function(item) {
                const category = item.getAttribute('data-category');
                const title = item.querySelector('h4');
                const description = item.querySelector('p');

                const matchesFilter = filter === 'all' || category === filter;
                const matchesSearch = !searchTerm ||
                    (title && title.textContent.toLowerCase().includes(searchTerm)) ||
                    (description && description.textContent.toLowerCase().includes(searchTerm));

                if (matchesFilter && matchesSearch) {
                    item.style.display = '';
                } else {
                    item.style.display = 'none';
                }
            });
        }

        filterButtons.forEach(function(btn) {
            btn.addEventListener('click', function() {
                filterButtons.forEach(function(b) {
                    b.classList.remove('active');
                });
                this.classList.add('active');
                filterResources();
            });
        });

        if (searchInput) {
            searchInput.addEventListener('input', filterResources);
        }
    }

    /**
     * Contact Form
     */
    function initContactForm() {
        const form = document.getElementById('contactForm');
        if (!form) return;

        form.addEventListener('submit', function(e) {
            e.preventDefault();

            // Simulate form submission
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;

            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

            setTimeout(function() {
                submitBtn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';

                setTimeout(function() {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalText;
                    form.reset();
                    showNotification('Thank you! Your message has been sent successfully.', 'success');
                }, 2000);
            }, 1500);
        });
    }

    /**
     * Newsletter Form
     */
    function initNewsletterForm() {
        const forms = document.querySelectorAll('#newsletterForm, .newsletter-form');

        forms.forEach(function(form) {
            form.addEventListener('submit', function(e) {
                e.preventDefault();

                const emailInput = form.querySelector('input[type="email"]');
                const submitBtn = form.querySelector('button[type="submit"]');
                const originalHTML = submitBtn.innerHTML;

                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';

                setTimeout(function() {
                    submitBtn.innerHTML = '<i class="fas fa-check"></i> Subscribed!';

                    setTimeout(function() {
                        submitBtn.disabled = false;
                        submitBtn.innerHTML = originalHTML;
                        form.reset();
                        showNotification('Thank you for subscribing to our newsletter!', 'success');
                    }, 2000);
                }, 1500);
            });
        });
    }

    /**
     * Volunteer Form
     */
    function initVolunteerForm() {
        const forms = document.querySelectorAll('#volunteerRegistration, #volunteerQuickForm, #edpApplication, #finLitRegister');

        forms.forEach(function(form) {
            if (!form) return;

            form.addEventListener('submit', function(e) {
                e.preventDefault();

                const submitBtn = form.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;

                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';

                setTimeout(function() {
                    submitBtn.innerHTML = '<i class="fas fa-check"></i> Application Submitted!';

                    setTimeout(function() {
                        submitBtn.disabled = false;
                        submitBtn.innerHTML = originalText;
                        form.reset();
                        showNotification('Thank you for your application! We will contact you soon.', 'success');
                    }, 2000);
                }, 2000);
            });
        });
    }

    /**
     * Career Guidance Tool
     */
    function initCareerGuidance() {
        const form = document.getElementById('careerGuidanceForm');
        const results = document.getElementById('careerResults');

        if (!form) return;

        // Make getCareerGuidance function globally available
        window.getCareerGuidance = function() {
            const subjects = [];
            const checkboxes = form.querySelectorAll('input[type="checkbox"]:checked');
            checkboxes.forEach(function(cb) {
                subjects.push(cb.value);
            });

            const environment = document.getElementById('workEnvironment');
            const workStyle = form.querySelector('input[name="workStyle"]:checked');

            // Simple recommendation logic
            const recommendations = [];

            if (subjects.includes('computer') || subjects.includes('math')) {
                recommendations.push('Software Developer', 'Data Analyst', 'IT Professional');
            }
            if (subjects.includes('science')) {
                recommendations.push('Healthcare Professional', 'Research Scientist');
            }
            if (subjects.includes('english') || subjects.includes('arts')) {
                recommendations.push('Content Writer', 'Designer', 'Marketing Professional');
            }
            if (subjects.includes('social')) {
                recommendations.push('Social Worker', 'Teacher', 'Counselor');
            }

            if (recommendations.length === 0) {
                recommendations.push('Business Professional', 'Sales Executive', 'Operations Manager');
            }

            if (results) {
                const recContainer = results.querySelector('.career-recommendation');
                if (recContainer) {
                    recContainer.innerHTML = recommendations.map(function(rec) {
                        return '<span class="badge bg-primary">' + rec + '</span>';
                    }).join(' ');
                }
                results.style.display = 'block';
                results.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        };
    }

    /**
     * Smooth Scroll
     */
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href === '#') return;

                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    const offsetTop = target.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    /**
     * Notification System
     */
    function showNotification(message, type) {
        type = type || 'info';

        // Remove existing notification
        const existing = document.querySelector('.notification-toast');
        if (existing) {
            existing.remove();
        }

        const notification = document.createElement('div');
        notification.className = 'notification-toast';
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
                <span>${message}</span>
            </div>
        `;

        // Add styles
        notification.style.cssText = `
            position: fixed;
            bottom: 20px;
            left: 50%;
            transform: translateX(-50%);
            z-index: 10000;
            padding: 16px 24px;
            border-radius: 12px;
            background: ${type === 'success' ? '#10B981' : type === 'error' ? '#EF4444' : '#3B82F6'};
            color: white;
            box-shadow: 0 10px 25px rgba(0,0,0,0.2);
            animation: slideInUp 0.5s ease;
        `;

        document.body.appendChild(notification);

        setTimeout(function() {
            notification.style.animation = 'slideInUp 0.5s ease reverse';
            setTimeout(function() {
                notification.remove();
            }, 500);
        }, 4000);
    }

    /**
     * Load More Buttons
     */
    document.addEventListener('click', function(e) {
        if (e.target.id === 'loadMoreStories' || e.target.id === 'loadMoreResources') {
            const btn = e.target;
            const originalText = btn.innerHTML;

            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
            btn.disabled = true;

            setTimeout(function() {
                btn.innerHTML = originalText;
                btn.disabled = false;
                showNotification('All items are now displayed.', 'info');
            }, 1500);
        }
    });

    /**
     * Utility: Throttle
     */
    function throttle(func, wait) {
        let timeout = null;
        let previous = 0;

        return function() {
            const now = Date.now();
            const remaining = wait - (now - previous);
            const context = this;
            const args = arguments;

            if (remaining <= 0 || remaining > wait) {
                if (timeout) {
                    clearTimeout(timeout);
                    timeout = null;
                }
                previous = now;
                func.apply(context, args);
            } else if (!timeout) {
                timeout = setTimeout(function() {
                    previous = Date.now();
                    timeout = null;
                    func.apply(context, args);
                }, remaining);
            }
        };
    }

    /**
     * Utility: Debounce
     */
    function debounce(func, wait, immediate) {
        let timeout = null;

        return function() {
            const context = this;
            const args = arguments;
            const later = function() {
                timeout = null;
                if (!immediate) func.apply(context, args);
            };
            const callNow = immediate && !timeout;
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
            if (callNow) func.apply(context, args);
        };
    }

})();
