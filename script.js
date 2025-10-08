document.addEventListener('DOMContentLoaded', () => {
    // Wait until the page and all resources are fully loaded
    window.addEventListener('load', () => {
        const preLoader = document.getElementById('pre-loader');
        if (preLoader) {
            // Add the 'loaded' class to trigger the CSS transition fade-out
            preLoader.classList.add('loaded');
        }
    });
// Function to handle smooth scrolling for navigation links
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    
    anchor.addEventListener('click', function (e) {
        
        e.preventDefault();

        
        const targetId = this.getAttribute('href');

        
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Functionality for the Mobile Menu Toggle

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('main-nav');
const navLinks = document.querySelectorAll('#main-nav a');

// 1. Toggle the menu when the hamburger icon is clicked
menuToggle.addEventListener('click', () => {
    nav.classList.toggle('nav-open');
});

// 2. Automatically close the menu when a link is clicked (on mobile)
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        // Only attempt to close if the menu is open
        if (nav.classList.contains('nav-open')) {
            nav.classList.remove('nav-open');
        }
        // Smooth scrolling is already handled by your previous code
    });
});
});
