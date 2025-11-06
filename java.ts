document.addEventListener('DOMContentLoaded', () => {
	// Animación de barras de habilidades
	const skillBars = document.querySelectorAll<HTMLElement>('.skill-progress');
	const observerOptions = {
		threshold: 0.5
	};

	const observer = new IntersectionObserver((entries) => {
		entries.forEach(entry => {
			if (entry.isIntersecting && entry.target instanceof HTMLElement) {
				const width = entry.target.getAttribute('style')?.match(/width:\s*(\d+%)/)?.[1] || '0%';
				entry.target.style.width = width;
			}
		});
	}, observerOptions);

	skillBars.forEach(bar => observer.observe(bar));

	// Formulario de contacto
	const form = document.getElementById('formContacto') as HTMLFormElement;
	const mensajeForm = document.getElementById('mensajeForm');
	
	if (form && mensajeForm) {
		form.addEventListener('submit', (e) => {
			e.preventDefault();
			
			// Obtener valores del formulario
			const nombre = (document.getElementById('nombre') as HTMLInputElement).value;
			const correo = (document.getElementById('correo') as HTMLInputElement).value;
			const asunto = (document.getElementById('asunto') as HTMLInputElement).value;
			const mensaje = (document.getElementById('mensajeContacto') as HTMLTextAreaElement).value;
			
			// Mostrar mensaje de éxito
			mensajeForm.textContent = `¡Gracias ${nombre}! Tu mensaje ha sido enviado. Te responderé pronto a ${correo}.`;
			mensajeForm.style.display = 'block';
			
			// Limpiar formulario
			form.reset();
			
			// Ocultar mensaje después de 5 segundos
			setTimeout(() => {
				mensajeForm.style.display = 'none';
			}, 5000);
		});
	}

	// Smooth scroll para navegación (si se agrega)
	document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach(anchor => {
		anchor.addEventListener('click', function (e: Event) {
			e.preventDefault();
			const href = this.getAttribute('href');
			if (href) {
				const target = document.querySelector(href);
				if (target) {
					target.scrollIntoView({
						behavior: 'smooth',
						block: 'start'
					});
				}
			}
		});
	});

	// Animación de entrada para las tarjetas de proyecto
	const projectCards = document.querySelectorAll<HTMLElement>('.project-card');
	projectCards.forEach((card, index) => {
		setTimeout(() => {
			card.style.opacity = '0';
			card.style.transform = 'translateY(20px)';
			card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
			
			setTimeout(() => {
				card.style.opacity = '1';
				card.style.transform = 'translateY(0)';
			}, 100);
		}, index * 100);
	});
});
