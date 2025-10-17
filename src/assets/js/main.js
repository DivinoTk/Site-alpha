// This file initializes the website's functionality and sets up event listeners.

document.addEventListener('DOMContentLoaded', () => {
    // Initialize UI components
    initializeUI();

    // Add event listeners
    setupEventListeners();
});

function initializeUI() {
    // Code to initialize UI components, such as sliders or modals
}

function setupEventListeners() {
    const menuToggle = document.querySelector('.menu-toggle');
    if (menuToggle) {
        menuToggle.addEventListener('click', toggleMenu);
    }
}

function toggleMenu() {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        navbar.classList.toggle('active');
    }
}