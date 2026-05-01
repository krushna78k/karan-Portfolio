// Custom Cursor
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

document.addEventListener('mousemove', (e) => {
    cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    setTimeout(() => {
        cursorFollower.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    }, 50);
});

// Interactive elements hover effect
const interactiveElements = document.querySelectorAll('a, button, .project-card, .skill-card, .service-box');
interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursorFollower.style.width = '50px';
        cursorFollower.style.height = '50px';
        cursorFollower.style.backgroundColor = 'rgba(0, 210, 255, 0.1)';
    });
    el.addEventListener('mouseleave', () => {
        cursorFollower.style.width = '30px';
        cursorFollower.style.height = '30px';
        cursorFollower.style.backgroundColor = 'transparent';
    });
});

// Mobile Navigation
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-links');
const navLinks = document.querySelectorAll('.nav-links li');

burger.addEventListener('click', () => {
    nav.classList.toggle('nav-active');
});
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('nav-active');
    });
});

// Typewriter Effect
const texts = ["Civil Engineering Student", "Graphic Designer", "Freelancer"];
let count = 0;
let index = 0;
let currentText = "";
let letter = "";
const typeWriterElement = document.querySelector('.typewriter');

(function type() {
    if(count === texts.length) { count = 0; }
    currentText = texts[count];
    letter = currentText.slice(0, ++index);
    
    typeWriterElement.textContent = letter;
    
    if(letter.length === currentText.length) {
        count++; index = 0;
        setTimeout(type, 2000);
    } else {
        setTimeout(type, 100);
    }
}());

// Particles JS Configuration
particlesJS('particles-js', {
    "particles": {
        "number": { "value": 80, "density": { "enable": true, "value_area": 800 } },
        "color": { "value": "#00d2ff" },
        "shape": { "type": "circle" },
        "opacity": { "value": 0.5, "random": true },
        "size": { "value": 3, "random": true },
        "line_linked": {
            "enable": true, "distance": 150, "color": "#00d2ff", "opacity": 0.2, "width": 1
        },
        "move": { "enable": true, "speed": 2, "direction": "none", "random": false, "straight": false, "out_mode": "out", "bounce": false }
    },
    "interactivity": {
        "detect_on": "canvas",
        "events": {
            "onhover": { "enable": true, "mode": "grab" },
            "onclick": { "enable": true, "mode": "push" },
            "resize": true
        },
        "modes": {
            "grab": { "distance": 140, "line_linked": { "opacity": 1 } },
            "push": { "particles_nb": 4 }
        }
    },
    "retina_detect": true
});

// Scroll Reveal Animation
const revealElements = document.querySelectorAll('.skill-card, .project-card, .timeline-item, .service-box');

const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
        if(entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
};

const revealOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };
const revealObserver = new IntersectionObserver(revealCallback, revealOptions);

revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease-out';
    revealObserver.observe(el);
});

// Certificate Modal Logic
const modal = document.getElementById("certModal");
const modalImg = document.getElementById("img01");
const captionText = document.getElementById("caption");
const timelineContents = document.querySelectorAll(".timeline-content");

timelineContents.forEach(content => {
    content.addEventListener("click", function() {
        const certImage = this.getAttribute("data-cert");
        const certTitle = this.querySelector("h3").innerText;
        
        if (certImage) {
            modal.style.display = "block";
            modalImg.src = certImage;
            captionText.innerHTML = certTitle;
        }
    });
});

// Close modal when clicking (X) or outside image
const span = document.getElementsByClassName("close")[0];
span.onclick = function() { 
    modal.style.display = "none";
}

window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

// Contact Form Email Redirection
function sendEmail(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // Replace with your actual email address
    const recipient = "karanjadhav0816@gmail.com"; 
    const subject = `Portfolio Contact from ${name}`;
    const body = `Name: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0AMessage:%0D%0A${message}`;
    
    window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${body}`;
}
