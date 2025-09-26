// Smooth scroll for anchor links with offset for sticky navbar and close mobile menu on click
document.addEventListener('DOMContentLoaded', function () {
    var navbar = document.querySelector('.navbar');
    var navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    var navLinksContainer = document.querySelector('.nav-links');
    var navToggle = document.querySelector('.nav-toggle');
    navLinks.forEach(function (link) {
        link.addEventListener('click', function (e) {
            var targetId = link.getAttribute('href').slice(1);
            var target = document.getElementById(targetId);
            if (target) {
                e.preventDefault();
                var navHeight = navbar ? navbar.offsetHeight : 0;
                var targetTop = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 8;
                window.scrollTo({
                    top: targetTop,
                    behavior: 'smooth'
                });
                // Close mobile menu if open
                if (navLinksContainer && navLinksContainer.classList.contains('open')) {
                    navLinksContainer.classList.remove('open');
                }
            }
        });
    });
});
// Animated scroll effects for sections and cards
document.addEventListener('DOMContentLoaded', function () {
    var animatedEls = document.querySelectorAll('.animate-scroll');
    function onScroll() {
        var trigger = window.innerHeight * 0.92;
        animatedEls.forEach(function (el) {
            var rect = el.getBoundingClientRect();
            if (rect.top < trigger) {
                el.classList.add('visible');
            }
        });
    }
    window.addEventListener('scroll', onScroll);
    onScroll();
});
// FAQ section toggle
document.addEventListener('DOMContentLoaded', function () {
    var faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(function (btn) {
        btn.addEventListener('click', function () {
            var item = btn.parentElement;
            item.classList.toggle('open');
        });
    });
});
// Newsletter form interaction
document.addEventListener('DOMContentLoaded', function () {
    var newsletterForm = document.querySelector('.newsletter-form');
    var newsletterSuccess = document.querySelector('.newsletter-success');
    if (newsletterForm && newsletterSuccess) {
        newsletterForm.addEventListener('submit', function (e) {
            e.preventDefault();
            newsletterSuccess.style.display = 'block';
            newsletterForm.reset();
            setTimeout(function () {
                newsletterSuccess.style.display = 'none';
            }, 3500);
        });
    }
});
// Mobile menu toggle for navbar
document.addEventListener('DOMContentLoaded', function () {
    var navToggle = document.querySelector('.nav-toggle');
    var navLinks = document.querySelector('.nav-links');
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', function () {
            navLinks.classList.toggle('open');
        });
    }
});
// Userneed section button interaction
document.addEventListener('DOMContentLoaded', function () {
    var userBtn = document.querySelector('.userneed-btn');
    if (userBtn) {
        userBtn.addEventListener('click', function () {
            alert('Thank you for your interest! Please use the contact form above or call us for a custom quote.');
        });
    }
});
// Nanj Farm - Simple JS for interactivity

document.addEventListener('DOMContentLoaded', function () {
    // Show a welcome message on page load
    setTimeout(function () {
        alert('Welcome to Nanj Farm! Explore our healthy hens and services.');
    }, 800);

    // Highlight product cards on click
    const cards = document.querySelectorAll('.product-card');
    cards.forEach(function (card) {
        card.addEventListener('click', function () {
            cards.forEach(c => c.classList.remove('active-product'));
            card.classList.add('active-product');
        });
    });
});
