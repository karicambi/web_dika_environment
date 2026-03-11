// Interactive JavaScript for smooth scrolling, mobile menu toggle, scroll animations, form handling, and dynamic effects

// Smooth Scrolling
const scrollLinks = document.querySelectorAll('a[href^="#"]');

scrollLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        targetSection.scrollIntoView({ behavior: 'smooth' });
    });
});

// Mobile Menu Toggle
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Scroll Animation
const animatedElements = document.querySelectorAll('.fade-in');

const handleScrollAnimation = () => {
    const triggerBottom = window.innerHeight / 5 * 4;

    animatedElements.forEach(element => {
        const boxTop = element.getBoundingClientRect().top;
        if(boxTop < triggerBottom) {
            element.classList.add('show');
        } else {
            element.classList.remove('show');
        }
    });
};

window.addEventListener('scroll', handleScrollAnimation);
handleScrollAnimation();

// Form Handling
const form = document.querySelector('form');
form.addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = new FormData(form);
    // Add your form handling logic here, e.g., send data to the server
    console.log('Form submitted:', formData);
});

// Dynamic Effects
setInterval(() => {
    const dynamicElements = document.querySelectorAll('.dynamic');
    dynamicElements.forEach(element => {
        element.classList.toggle('active');
    });
}, 2000);