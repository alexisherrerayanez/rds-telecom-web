(() => {
  'use strict';

  // Punto de integración opcional (Formspree / backend propio).
  // Si permanece vacío, el formulario valida y abre un borrador prellenado por correo (mailto:).
  const FORM_ENDPOINT = '';

  const PROJECTS = {
    'clinica-las-condes': {
      title: 'Clínica Las Condes — Cableado Estructurado Cat6',
      category: 'Salud',
      image: 'assets/img/proyecto-clinica-las-condes.png',
      alt: 'Cableado estructurado Cat6 certificado en Clínica Las Condes',
      description:
        'Instalación, conexión y certificación completa de infraestructura de datos de alta densidad para los pisos 6 y 7 (Pediatría), ejecutada bajo estrictas normativas hospitalarias y de seguridad.',
      specs: [
        '730 puntos de red Categoría 6 (1000BASE-T, norma T568A).',
        'Certificación individual mediante equipo Fluke Networks DTX-1800.',
        'Ordenamiento integral de racks y trazabilidad completa de puertos.'
      ]
    },
    'estadio-nacional': {
      title: 'Estadio Nacional de Chile — Seguridad CCTV',
      category: 'Infraestructura y Público',
      image: 'assets/img/proyecto-estadio-nacional.png',
      alt: 'Vista aérea del Estadio Nacional de Chile',
      description:
        'Servicio de mantención preventiva y correctiva de cámaras de videovigilancia en uno de los recintos deportivos más exigentes del país.',
      specs: [
        'Mantención integral de 15 cámaras de vigilancia.',
        'Operación realizada por equipo técnico certificado para trabajos en altura.',
        'Aseguramiento de continuidad operativa y monitoreo de instalaciones.'
      ]
    },
    'parque-titanium': {
      title: 'Parque Titanium Vitacura — Fibra Óptica',
      category: 'Infraestructura y Público',
      image: 'assets/img/proyecto-parque-titanium.png',
      alt: 'Complejo corporativo Parque Titanium en Vitacura',
      description:
        'Despliegue y validación de enlaces de fibra óptica para interconexión de nodos corporativos de alto desempeño.',
      specs: [
        'Tendido, conexión, fusión y certificación de nuevas fibras ópticas.',
        'Medición de enlaces existentes con reflectómetro OTDR y bobinas de lanzamiento.',
        'Conectividad validada extremo a extremo entre nodos.'
      ]
    },
    'mun-las-condes': {
      title: 'Municipalidad de Las Condes — Red y Energía',
      category: 'Infraestructura y Público',
      image: 'assets/img/proyecto-mun-las-condes.png',
      alt: 'Obras en altura para Departamento de Tránsito y Piscinas en Las Condes',
      description:
        'Habilitación combinada de datos y energía para el Departamento de Tránsito y recinto de piscinas municipales.',
      specs: [
        'Canalización, tendido y certificación de 50 puntos de red Cat6 con equipo LANTEK II.',
        'Tendido y conexión de 30 puntos eléctricos en tableros TDF.',
        'Alimentación eléctrica para climatización y montaje completo de equipos de red.'
      ]
    },
    'mun-vitacura': {
      title: 'Municipalidad de Vitacura — Fibra Óptica',
      category: 'Infraestructura y Público',
      image: 'assets/img/proyecto-mun-vitacura.png',
      alt: 'Instalación y fusión de fibra óptica en Municipalidad de Vitacura',
      description:
        'Solución integral de conectividad óptica para las nuevas oficinas del sector de Permisos de Circulación.',
      specs: [
        'Análisis de requerimientos y planificación de trazado de fibra óptica.',
        'Tendido, conexión y fusión con equipamiento de última generación.',
        'Infraestructura estable de alta velocidad sin interrupciones de atención.'
      ]
    },
    'telefonia-bancaria': {
      title: 'Atención Diaria Telefonía Bancaria (Belltech)',
      category: 'Banca',
      image: 'assets/img/proyecto-telefonia-bancaria.png',
      alt: 'Plataforma de telefonía empresarial Avaya para banca',
      description:
        'Operación continua de soporte en terreno en coordinación con mesa de ayuda mediante sistema de tickets para entidades bancarias.',
      specs: [
        'Resolución de incidencias en plazo objetivo de 1 a 3 horas.',
        'Cambios de equipos, reconfiguración, cableado y mantención de Gateways.',
        'Soporte multimarca: Avaya, Cisco, Yealink, Panasonic, Samsung, Siemens y Nortel.'
      ]
    },
    'banco-estado': {
      title: 'BancoEstado — Proyecto Conecta y BT2001',
      category: 'Banca',
      image: 'assets/img/proyecto-banco-estado.png',
      alt: 'Módulos de autoconsulta BT2001 en BancoEstado',
      description:
        'Más de 6 años de respaldo técnico en instalaciones, retiros, traslados a comunas remotas (Proyecto Conecta) y mantención nacional.',
      specs: [
        'Armado, anclaje, ruteo de cableado y puesta en marcha de equipos BT2001.',
        'Despliegue territorial en sucursales urbanas y localidades extremas.',
        'Cambio de pantallas, reparación de impresoras y hardware interno en terreno.'
      ]
    },
    'banco-chile': {
      title: 'Banco de Chile — Autoconsulta BT3000',
      category: 'Banca',
      image: 'assets/img/proyecto-banco-chile.png',
      alt: 'Equipos de autoservicio BT3000 en Banco de Chile',
      description:
        'Servicio continuo por más de 6 años en distribución, habilitación y mantenimiento nacional de tótems de autoconsulta.',
      specs: [
        'Traslados en Región Metropolitana y distribución a nivel nacional.',
        'Anclaje, conexión, configuración y mantenciones preventivas periódicas.',
        'Soporte correctivo con reemplazo de pantallas, impresoras y reconfiguración.'
      ]
    },
    unired: {
      title: 'UNIRED — Módulos de Autoatención BT5000',
      category: 'Retail',
      image: 'assets/img/proyecto-unired.png',
      alt: 'Tótems de autoatención UNIRED en supermercados',
      description:
        'Operación nacional por más de 4 años para la red de pagos UNIRED en cadenas Unimarc, Alvi y Mayorista 10.',
      specs: [
        'Armado, anclaje, ruteo de red y configuración integral de modelos BT5000.',
        'Distribución, retiros y logística nacional entre tiendas.',
        'Mantención preventiva y reparación de periféricos en sitio.'
      ]
    },
    cencosud: {
      title: 'Cencosud — Autoatención Jumbo, Easy y Paris',
      category: 'Retail',
      image: 'assets/img/proyecto-cencosud.png',
      alt: 'Equipos de autoatención BT6000 Prime y Slim para Cencosud',
      description:
        'Proyecto continuo superior a 5 años para la operación de tótems de autoatención en las principales tiendas del holding.',
      specs: [
        'Despliegue de modelos BT6000 Prime y BT6000 Slim a nivel nacional.',
        'Instalaciones, retiros, movimientos internos y mantenciones preventivas.',
        'Equipo técnico especializado para resolución rápida de fallas.'
      ]
    },
    'clinica-indisa': {
      title: 'Clínica Indisa & RedSalud — Autoatención',
      category: 'Salud',
      image: 'assets/img/proyecto-clinica-indisa.png',
      alt: 'Kioscos BT6500 instalados en Clínica Indisa',
      description:
        'Habilitación, migración gradual de equipamiento y soporte técnico permanente en centros clínicos de alta afluencia.',
      specs: [
        'Clínica Indisa (Providencia y Maipú): migración a equipos BT6500 y retiro a bodega.',
        'RedSalud (Estación Central y sedes): instalación, configuración y pruebas exhaustivas.',
        'Personal técnico en terreno dedicado para asegurar operación continua.'
      ]
    },
    'zippedi-starken': {
      title: 'Robótica Zippedi & Autoatención Starken',
      category: 'Logística y Robótica',
      image: 'assets/img/proyecto-zippedi.png',
      alt: 'Robot de inventario Zippedi desplegado en Sodimac y Tottus',
      description:
        'Despliegues tecnológicos especializados de robótica en retail y kioscos logísticos con pesaje y visión integrada.',
      specs: [
        'Sodimac y Tottus (Zippedi): ensamblaje nocturno, mapeo completo de tienda y soporte nacional.',
        'Starken (BT8000): traslado, anclaje, configuración de sistema, balanzas y cámaras en Santiago.',
        'Tottus JADE & AquaChile: movimientos de cajas rápidas y equipos RR.HH. en zona sur.'
      ]
    }
  };

  // Año dinámico en footer
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Header scroll state + barra de progreso
  const header = document.querySelector('.site-header');
  const scrollProgress = document.getElementById('scrollProgress');
  const onScroll = () => {
    if (header) {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    }
    if (scrollProgress) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.min(100, (window.scrollY / maxScroll) * 100) : 0;
      scrollProgress.style.width = `${pct.toFixed(2)}%`;
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Menú móvil
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  if (navToggle && mainNav) {
    const closeNav = () => {
      mainNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    };

    navToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeNav);
    });
  }

  // Navegación activa según scroll
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  if ('IntersectionObserver' in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
          });
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }

  // Inicialización de cintas infinitas de logos (clonado sin saltos)
  document.querySelectorAll('.logo-marquee-track').forEach((track) => {
    const group = track.querySelector('.logo-marquee-group');
    if (!group) return;
    const clone = group.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    clone.querySelectorAll('img').forEach((img) => {
      img.setAttribute('loading', 'eager');
    });
    track.appendChild(clone);
  });

  // Animación de aparición escalonada al hacer scroll
  document.querySelectorAll('.project-card').forEach((card) => {
    card.classList.add('reveal');
  });

  ['.about-grid', '.services-grid', '.sla-grid', '.projects-grid'].forEach((selector) => {
    const grid = document.querySelector(selector);
    if (!grid) return;
    Array.from(grid.children).forEach((child, idx) => {
      if (child.classList.contains('reveal')) {
        child.style.setProperty('--reveal-delay', `${(idx % 4) * 70}ms`);
      }
    });
  });

  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Filtros de proyectos
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter || 'all';
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      projectCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
        if (match) {
          card.classList.add('is-visible');
          card.classList.remove('is-entering');
          void card.offsetWidth;
          card.classList.add('is-entering');
          setTimeout(() => card.classList.remove('is-entering'), 380);
        }
      });
    });
  });

  // Modal de proyecto
  const modal = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');
  const modalImage = document.getElementById('modalImage');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalDescription = document.getElementById('modalDescription');
  const modalSpecs = document.getElementById('modalSpecs');
  const modalQuoteBtn = document.getElementById('modalQuoteBtn');
  let lastFocusedTrigger = null;

  const openModal = (projectId, triggerEl) => {
    const data = PROJECTS[projectId];
    if (!data || !modal) return;
    lastFocusedTrigger = triggerEl || null;
    modalImage.src = data.image;
    modalImage.alt = data.alt;
    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalDescription.textContent = data.description;
    modalSpecs.innerHTML = '';
    data.specs.forEach((spec) => {
      const li = document.createElement('li');
      li.textContent = spec;
      modalSpecs.appendChild(li);
    });
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  };

  const closeModal = () => {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedTrigger) {
      lastFocusedTrigger.focus();
      lastFocusedTrigger = null;
    }
  };

  document.querySelectorAll('.project-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const card = trigger.closest('.project-card');
      if (card?.dataset.projectId) {
        openModal(card.dataset.projectId, trigger);
      }
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalQuoteBtn) modalQuoteBtn.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // Formulario de contacto
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');
  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      formFeedback.className = 'form-feedback';
      formFeedback.textContent = '';

      const nombre = contactForm.nombre.value.trim();
      const empresa = contactForm.empresa.value.trim();
      const email = contactForm.email.value.trim();
      const telefono = contactForm.telefono.value.trim();
      const servicio = contactForm.servicio.value;
      const mensaje = contactForm.mensaje.value.trim();

      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!nombre || !emailValid || !telefono || !mensaje) {
        formFeedback.classList.add('is-error');
        formFeedback.textContent = 'Por favor complete los campos obligatorios (*) con un correo válido.';
        return;
      }

      if (FORM_ENDPOINT) {
        try {
          const res = await fetch(FORM_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ nombre, empresa, email, telefono, servicio, mensaje })
          });
          if (!res.ok) throw new Error('Error en el envío');
          formFeedback.classList.add('is-success');
          formFeedback.textContent = 'Solicitud enviada con éxito. Nuestro equipo le contactará a la brevedad.';
          contactForm.reset();
        } catch {
          formFeedback.classList.add('is-error');
          formFeedback.textContent = 'No fue posible enviar en línea. Escríbanos directo a contacto@rdstelecom.cl.';
        }
        return;
      }

      const subject = encodeURIComponent(`Contacto Web RDS Telecom - ${servicio}`);
      const body = encodeURIComponent(
        `Nombre: ${nombre}\nEmpresa: ${empresa || 'No indicada'}\nCorreo: ${email}\nTeléfono: ${telefono}\nServicio: ${servicio}\n\nDetalle:\n${mensaje}`
      );
      window.location.href = `mailto:contacto@rdstelecom.cl?subject=${subject}&body=${body}`;
      formFeedback.classList.add('is-success');
      formFeedback.textContent = 'Se ha preparado su mensaje para contacto@rdstelecom.cl. Nuestro equipo responderá a la brevedad.';
    });
  }
})();
