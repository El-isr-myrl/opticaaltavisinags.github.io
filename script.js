document.addEventListener("DOMContentLoaded", function() {
    // 1. Animaciones de entrada al hacer scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, { threshold: 0.1 });

    // 0. Header: encogimiento suave al hacer scroll (Shrink on Scroll)
    const header = document.querySelector('header');
    if (header) {
        const SCROLL_THRESHOLD = 60; // px a partir de los cuales se activa el efecto
        window.addEventListener('scroll', function() {
            if (window.scrollY > SCROLL_THRESHOLD) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }, { passive: true }); // passive: true mejora el rendimiento del scroll
    }

    document.querySelectorAll('.fade-in-section').forEach((el) => {
        observer.observe(el);
    });

    // 2. Lógica para menú móvil responsivo (drawer)
    const navLinks = document.querySelector('.nav-links');
    const menuToggle = document.getElementById('menuToggle');
    
    if (menuToggle && navLinks) {
        // Crear capa de fondo (overlay) dinámicamente si no existe
        let overlay = document.querySelector('.menu-overlay');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.className = 'menu-overlay';
            document.body.appendChild(overlay);
        }

        // Función para abrir y cerrar el menú
        menuToggle.addEventListener('click', function() {
            const isActive = navLinks.classList.toggle('active');
            menuToggle.classList.toggle('active');
            overlay.classList.toggle('active');
            
            // Cambiar ícono de barras a X
            const icon = menuToggle.querySelector('i');
            if (icon) {
                if (isActive) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-xmark');
                } else {
                    icon.classList.remove('fa-xmark');
                    icon.classList.add('fa-bars');
                }
            }
            
            // Bloquear scroll de la página al abrir menú
            document.body.style.overflow = isActive ? 'hidden' : '';
        });

        // Función para cerrar el menú de manera limpia
        function closeMenu() {
            navLinks.classList.remove('active');
            menuToggle.classList.remove('active');
            overlay.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
            document.body.style.overflow = '';
        }

        // Cerrar menú al hacer clic en el overlay o en cualquier enlace
        overlay.addEventListener('click', closeMenu);
        
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', closeMenu);
        });

        // Cerrar menú automáticamente si la ventana se agranda a escritorio
        window.addEventListener('resize', function() {
            if (window.innerWidth > 768) {
                closeMenu();
            }
        });
    }

    // 3. Lógica para el formulario de contacto de WhatsApp
    const whatsappForm = document.getElementById('whatsappForm');
    if (whatsappForm) {
        whatsappForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevenir recarga o comportamiento por defecto
            
            const nombre = document.getElementById('nombre').value.trim();
            const email = document.getElementById('email').value.trim();
            const telefono = document.getElementById('telefono').value.trim();
            const mensaje = document.getElementById('mensaje').value.trim();
            
            // Formatear el texto de manera premium y legible para WhatsApp
            const textoMensaje = `*ÓPTICA ALTA VISIÓN - NUEVO MENSAJE DE CONTACTO*\n\n` +
                                 `• *Nombre Completo:* ${nombre}\n` +
                                 `• *Correo Electrónico:* ${email}\n` +
                                 `• *Teléfono:* ${telefono}\n\n` +
                                 `*Consulta / Mensaje:*\n"${mensaje}"`;
            
            const textoCodificado = encodeURIComponent(textoMensaje);
            const numeroWhatsApp = "5214496583026";
            const urlWhatsApp = `https://api.whatsapp.com/send?phone=${numeroWhatsApp}&text=${textoCodificado}`;
            
            // Redireccionar al usuario a WhatsApp en pestaña nueva
            window.open(urlWhatsApp, '_blank');
        });
    }

    // 4. Lógica para el Lightbox de imágenes Premium
    const images = document.querySelectorAll('img:not(.logo img):not(footer img):not(.video-placeholder img)');
    if (images.length > 0) {
        // Crear el modal del lightbox dinámicamente si no existe en el DOM
        let lightbox = document.querySelector('.lightbox-modal');
        if (!lightbox) {
            lightbox = document.createElement('div');
            lightbox.className = 'lightbox-modal';
            lightbox.innerHTML = `
                <button class="lightbox-close" aria-label="Cerrar imagen"><i class="fas fa-xmark"></i></button>
                <img class="lightbox-content" src="" alt="">
                <div class="lightbox-caption"></div>
            `;
            document.body.appendChild(lightbox);
        }

        const lightboxImg = lightbox.querySelector('.lightbox-content');
        const lightboxCaption = lightbox.querySelector('.lightbox-caption');
        const lightboxClose = lightbox.querySelector('.lightbox-close');

        // Abrir lightbox al hacer clic en una imagen elegible
        images.forEach(img => {
            img.addEventListener('click', function() {
                lightboxImg.src = this.src;
                lightboxImg.alt = this.alt;
                lightboxCaption.textContent = this.alt || "Óptica Alta Visión";
                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden'; // Bloquear scroll
            });
        });

        // Función para cerrar el lightbox de forma limpia
        function closeLightbox() {
            lightbox.classList.remove('active');
            document.body.style.overflow = ''; // Restaurar scroll
            
            // Vaciar el src tras finalizar la transición para evitar parpadeos previos la próxima vez
            setTimeout(() => {
                if (!lightbox.classList.contains('active')) {
                    lightboxImg.src = "";
                }
            }, 400);
        }

        // Cerrar al pulsar el botón de cerrar
        lightboxClose.addEventListener('click', closeLightbox);

        // Cerrar si se hace clic fuera de la imagen (en el fondo translúcido)
        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox || e.target === lightboxClose) {
                closeLightbox();
            }
        });

        // Cerrar con la tecla de escape (para mayor accesibilidad)
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeLightbox();
            }
        });
    }
});
