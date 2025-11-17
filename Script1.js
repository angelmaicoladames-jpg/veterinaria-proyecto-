document.addEventListener('DOMContentLoaded', () => {
    // 1. SCROLL SUAVE PARA ENLACES DE NAVEGACIÓN
    // Selecciona todos los enlaces con la clase 'smooth-scroll'
    document.querySelectorAll('a.smooth-scroll').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            // Previene el comportamiento de anclaje predeterminado (salto)
            e.preventDefault();

            // Obtiene el ID del destino (ej: #contacto)
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            // Verifica si el elemento existe antes de hacer scroll
            if (targetElement) {
                // Realiza el scroll suave
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });

                // Cierra el navbar en vista móvil después de hacer click
                const navbarCollapse = document.getElementById('navbarNav');
                const bsCollapse = new bootstrap.Collapse(navbarCollapse, { toggle: false });
                if (navbarCollapse.classList.contains('show')) {
                    bsCollapse.hide();
                }
            }
        });
    });

    // 2. VALIDACIÓN BÁSICA DEL FORMULARIO DE CONTACTO
    const contactForm = document.getElementById('contactForm');
    const emailInput = document.getElementById('email');

    contactForm.addEventListener('submit', function (event) {
        let formValid = true;

        // Limpiar validaciones previas de Bootstrap
        contactForm.querySelectorAll('.form-control').forEach(input => {
            input.classList.remove('is-invalid');
        });

        // Validar Nombre (mínimo 3 caracteres)
        const nombreInput = document.getElementById('nombre');
        if (nombreInput.value.trim().length < 3) {
            nombreInput.classList.add('is-invalid');
            formValid = false;
        }

        // Validar Mensaje (mínimo 10 caracteres)
        const mensajeInput = document.getElementById('mensaje');
        if (mensajeInput.value.trim().length < 10) {
            mensajeInput.classList.add('is-invalid');
            formValid = false;
        }

        // Validar Email con RegEx (Validación de Email)
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value.trim())) {
            emailInput.classList.add('is-invalid');
            formValid = false;
        }

        if (!formValid) {
            event.preventDefault(); // Detener el envío si la validación falla
            event.stopPropagation();
        } else {
            // 3. SIMULACRO DE ENVÍO Y ACTIVACIÓN DEL MODAL
            // Si el formulario es válido, prevenimos el envío real (para evitar recarga de página)
            // y activamos el modal de simulación de "detección de correo".
            event.preventDefault();

            // Simular el proceso de envío de correo:
            // 1. Obtener los datos del formulario (para incluirlos en el mailto)
            const nombre = nombreInput.value.trim();
            const mensaje = mensajeInput.value.trim();
            const email = emailInput.value.trim();

            // 2. Construir el cuerpo del mailto
            const subject = encodeURIComponent(`Consulta de ${nombre}`);
            const body = encodeURIComponent(`De: ${nombre} (${email})\n\nMensaje:\n${mensaje}`);
            const mailtoUrl = `mailto:info@patitasfelices.com?subject=${subject}&body=${body}`;

            // 3. Abrir el enlace mailto (esto abre la aplicación de correo)
            window.open(mailtoUrl, '_blank'); // Abre en una nueva pestaña/ventana

            // 4. Mostrar el Modal (Simulacro de "Detección de Aplicación")
            // La detección real de si una aplicación de correo se abrió es compleja/imposible en navegadores por seguridad.
            // Se usa el modal justo después de llamar a `window.open` como el evento solicitado.
            const emailModal = new bootstrap.Modal(document.getElementById('emailConfirmationModal'));
            emailModal.show();

            // Opcional: Resetear el formulario después de la acción
            contactForm.reset();
        }

        contactForm.classList.add('was-validated');
    });
});// JavaScript source code
