const tabButtons = document.querySelectorAll('.tab-btn');
const pages = document.querySelectorAll('.page');

function switchTab(targetId) {
    tabButtons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.target === targetId);
    });

    pages.forEach(page => {
        page.classList.toggle('active', page.id === targetId);
    });
}

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        switchTab(button.dataset.target);
    });
});

document.querySelector('.logo').addEventListener('click', (e) => {
    e.preventDefault();
    switchTab('home');
});

const roles = [
    "Web Developer",
    "Computer Science Student",
    "Digital Problem Solver"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingElement = document.getElementById('typing-text');

function typeEffect() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
        typingElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }

    let speed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentRole.length) {
        speed = 1600;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 350;
    }

    setTimeout(typeEffect, speed);
}

document.addEventListener('DOMContentLoaded', typeEffect);
