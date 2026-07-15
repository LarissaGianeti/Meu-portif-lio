document.addEventListener('DOMContentLoaded', () => {
    
    // 1. DATA AUTOMÁTICA NO RODAPÉ
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 2. MENU RESPONSIVO (HAMBÚRGUER)
    const menuToggle = document.querySelector('.menu-toggle');
    const navbar = document.querySelector('.navbar');

    if (menuToggle && navbar) {
        menuToggle.addEventListener('click', () => {
            const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
            menuToggle.setAttribute('aria-expanded', !isExpanded);
            menuToggle.classList.toggle('active');
            navbar.classList.toggle('active');
        });

        // Fecha o menu ao clicar em qualquer link (útil para mobile)
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navbar.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // 3. ROLAGEM SUAVE AO CLICAR NO MENU
    const linksLinks = document.querySelectorAll('.navbar a, .hero-buttons a');
    
    linksLinks.forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            // Só executa se for um link interno válido
            if (targetId.startsWith('#') && targetId !== '#') {
                e.preventDefault();
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    // Desfoca o botão para evitar estilos indesejados
                    this.blur();
                    
                    // Calcula a posição descontando a altura do header fixo
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = targetSection.offsetTop - headerHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // 4. DESTACAR ITEM ATIVO NO MENU CONFORME A ROLAGEM
    const sections = document.querySelectorAll('section');
    const menuItems = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        const headerHeight = document.querySelector('.header').offsetHeight + 20;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            // Se passou do topo da seção considerando o menu fixo
            if (window.scrollY >= sectionTop - headerHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        menuItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${currentSectionId}`) {
                item.classList.add('active');
            }
        });
    });

    // 5. BOTÃO VOLTAR AO TOPO
    const backToTopButton = document.querySelector('.back-to-top');

    if (backToTopButton) {
        window.addEventListener('scroll', () => {
            // Exibe o botão após rolar 400px para baixo
            if (window.scrollY > 400) {
                backToTopButton.classList.add('visible');
            } else {
                backToTopButton.classList.remove('visible');
            }
        });

        backToTopButton.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // 6. ANIMAÇÃO DE ENTRADA DAS SEÇÕES (INTERSECTION OBSERVER)
    const scrollSections = document.querySelectorAll('.section-scroll');
    
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // Se a seção estiver visível na tela, adiciona a classe que aciona o CSS
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Deixa de observar a seção após ela aparecer pela primeira vez
                sectionObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15 // Dispara quando 15% da seção está visível
    });

    scrollSections.forEach(section => {
        sectionObserver.observe(section);
    });
});