document.addEventListener('DOMContentLoaded', () => {
    // Reveal elements on scroll
    const revealElements = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 100;

        revealElements.forEach((el) => {
            const elementTop = el.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                el.classList.add('active');
            }
        });
    };

    // Trigger on load
    revealOnScroll();

    // Trigger on scroll
    window.addEventListener('scroll', revealOnScroll);

    // Navbar background blur on scroll
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.background = 'rgba(10, 10, 10, 0.9)';
            nav.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.1)';
        } else {
            nav.style.background = 'rgba(10, 10, 10, 0.8)';
            nav.style.boxShadow = 'none';
        }
    });

    // Language Toggle Logic
    const translations = {
        en: {
            nav_about: "About",
            nav_skills: "Skills",
            nav_projects: "Projects",
            nav_cv: "View CV",
            hero_role: "Backend Developer",
            hero_greeting: "Hi, I'm <span class=\"gradient-text\">Diego Zetina</span>.",
            hero_desc: "Computer Science Student at UPIICSA, Programming Technician graduated from CECyT 9 (Juan de Dios Bátiz) with a strong foundation in logic and software engineering. Currently specializing in building scalable systems and high-performance APIs using FastAPI. I am the founder of Animallia, a live platform where I apply modern architectures and database management to solve real-world problems. Driven by technical efficiency, Linux environments, and a strategic (playbook) approach to software development.",
            hero_btn_work: "View My Work",
            hero_btn_cv: "Download CV",
            skills_title: "Technical <span class=\"gradient-text\">Versatility</span>",
            skills_sec_auth: "Security & Auth",
            skill_cat_stack: "<i class='bx bx-layer'></i> Principal Stack",
            skill_cat_infra: "<i class='bx bx-server'></i> Infrastructure",
            skill_db: "DB Management",
            skill_cat_maker: "<i class='bx bx-chip'></i> Hardware & Maker",
            skill_laser: "Laser Engraving (Atomstack)",
            skill_welding: "Welding & Carpentry",
            projects_title: "Featured <span class=\"gradient-text\">Project</span>",
            project_desc: "A smart identification platform for pets using QR-coded tags. I developed an API with FastAPI to manage dynamic digital profiles, integrating geolocation features upon scanning and a scalable data architecture on Supabase. I implemented secure JWT authentication and optimized database queries to ensure immediate response times during critical search situations.",
            project_btn: "Visit animallia.app",
            interests_title: "Beyond <span class=\"gradient-text\">the Code</span>",
            interest_football_title: "American Football",
            interest_football_desc: "Strategy and teamwork.",
            interest_auto_title: "Automotive",
            interest_auto_desc: "Passion for complex systems functioning and mechanics.",
            interest_carpentry_title: "Carpentry & Welding",
            interest_carpentry_desc: "Focus on build quality and attention to detail.",
            footer_rights: "&copy; 2026 Diego Zetina. All rights reserved."
        },
        es: {
            nav_about: "Sobre Mí",
            nav_skills: "Habilidades",
            nav_projects: "Proyectos",
            nav_cv: "Ver CV",
            hero_role: "Desarrollador Backend",
            hero_greeting: "Hola, soy <span class=\"gradient-text\">Diego Zetina</span>.",
            hero_desc: "Estudiante de Ciencias de la Informática en UPIICSA, Técnico en Programación egresado del CECyT 9 con sólida base en lógica y desarrollo de software. Actualmente enfocado en la creación de sistemas escalables y APIs de alto rendimiento con FastAPI. Soy fundador de Animallia, una plataforma funcional donde aplico arquitecturas modernas y gestión de bases de datos para resolver problemas del mundo real. Apasionado por la eficiencia técnica, los sistemas Linux y el aprendizaje continuo en entornos de alta exigencia.",
            hero_btn_work: "Ver mi trabajo",
            hero_btn_cv: "Descargar CV",
            skills_title: "Versatilidad <span class=\"gradient-text\">Técnica</span>",
            skills_sec_auth: "Seguridad y Autenticación",
            skill_cat_stack: "<i class='bx bx-layer'></i> Stack Principal",
            skill_cat_infra: "<i class='bx bx-server'></i> Infraestructura",
            skill_homelab: "Admin de Servidores (ThinkCentre)",
            skill_db: "Gestión de BD",
            skill_cat_maker: "<i class='bx bx-chip'></i> Hardware & Maker",
            skill_laser: "Grabado Láser (Atomstack)",
            skill_electronics: "Electrónica (Arduino/ESP32)",
            skill_welding: "Soldadura y Carpintería",
            projects_title: "Proyecto <span class=\"gradient-text\">Destacado</span>",
            project_desc: "Plataforma de identificación inteligente para mascotas mediante placas con tecnología QR. Desarrollé una API con FastAPI que gestiona perfiles digitales dinámicos, integrando geolocalización al momento del escaneo y una arquitectura de datos escalable en Supabase. Implementé autenticación segura con JWT y optimicé las consultas para garantizar respuestas inmediatas en situaciones críticas de búsqueda.",
            project_btn: "Visitar animallia.app",
            interests_title: "Más Allá <span class=\"gradient-text\">del Código</span>",
            interest_football_title: "Fútbol Americano",
            interest_football_desc: "Estrategia y trabajo en equipo.",
            interest_auto_title: "Automotriz",
            interest_auto_desc: "Pasión por el funcionamiento de sistemas complejos y mecánica.",
            interest_carpentry_title: "Carpintería y Soldadura",
            interest_carpentry_desc: "Enfoque en la calidad de construcción y atención al detalle.",
            footer_rights: "&copy; 2026 Diego Zetina. Todos los derechos reservados."
        }
    };

    let currentLang = 'en';
    const langToggleBtn = document.getElementById('lang-toggle');
    const elementsToTranslate = document.querySelectorAll('[data-i18n]');

    langToggleBtn.addEventListener('click', () => {
        currentLang = currentLang === 'en' ? 'es' : 'en';
        // When language is Spanish, button shows 'EN' to switch back, and vice-versa
        langToggleBtn.textContent = currentLang === 'en' ? 'ES' : 'EN';

        elementsToTranslate.forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[currentLang][key]) {
                el.innerHTML = translations[currentLang][key];
            }
        });
    });
});
