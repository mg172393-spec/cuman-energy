document.addEventListener('DOMContentLoaded', () => {

    // =====================================================================
    // 1. FONDOS DE TRANSICIÓN POR OPCIÓN (INICIO, PRODUCTOS, ACERCA, CONTACTO)
    //    Aquí defines qué imagen de fondo se usa al entrar a cada opción.
    //    Ruta base desde js/script.js: 'img/...'
    // =====================================================================
    const FONDOS = {
        inicio:       'img/brand/inicio.jpg',          // Fondo al seleccionar INICIO
        productos:    'img/brand/acerca-de_cuman.png', // Fondo al seleccionar PRODUCTOS
        acerca:       'img/brand/productos.png',       // Fondo al seleccionar ACERCA DE CUMAN
        contacto:     'img/brand/contacto.jpg',        // Fondo al seleccionar CONTACTO
        solar:        'img/brand/acerca-de_cuman.png', // Fondo subvista Energía Solar
        calentadores: 'img/brand/acerca-de_cuman.png', // Fondo subvista Calentadores de Agua
        lavanderia:   'img/brand/acerca-de_cuman.png', // Fondo subvista Lavandería Industrial
        filtrado:     'img/brand/acerca-de_cuman.png'  // Fondo subvista Sistemas de Filtrado de Agua
    };

    const bgLayer = document.getElementById('bgTransitionLayer');
    let currentBgUrl = FONDOS.inicio;
    let bgSwitchTimer = null;

    function changeBackground(bgUrl) {
        if (!bgUrl || !bgLayer) return;
        if (bgUrl === currentBgUrl && bgLayer.style.backgroundImage) return;

        const preloader = new Image();
        preloader.src = bgUrl;

        const applyBg = () => {
            currentBgUrl = bgUrl;
            clearTimeout(bgSwitchTimer);
            bgLayer.classList.add('is-switching');

            bgSwitchTimer = setTimeout(() => {
                bgLayer.style.backgroundImage = `url('${bgUrl}')`;
                requestAnimationFrame(() => {
                    bgLayer.classList.remove('is-switching');
                });
            }, 180);
        };

        if (preloader.complete) {
            applyBg();
        } else {
            preloader.onload = applyBg;
            preloader.onerror = applyBg;
        }
    }

    function setActiveNav(navId) {
        document.querySelectorAll('.main-nav a').forEach(link => {
            link.classList.toggle('is-active', link.id === navId);
        });
    }

    function scrollToTopSmooth() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // =====================================================================
    // 2. MODAL LIGHTBOX (VISOR DE FOTOGRAFÍAS AMPLIADAS)
    // =====================================================================
    let lightboxItems = [];
    let currentLightboxIndex = 0;

    const lightboxModal = document.getElementById('projectLightboxModal');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxPrevBtn = document.getElementById('lightboxPrevBtn');
    const lightboxNextBtn = document.getElementById('lightboxNextBtn');
    const lightboxCloseBtn = document.getElementById('lightboxCloseBtn');
    const lightboxBackdrop = document.getElementById('lightboxBackdrop');

    function openLightbox(items, startIndex = 0) {
        if (!items || !items.length || !lightboxModal) return;
        lightboxItems = items;
        currentLightboxIndex = startIndex;
        updateLightboxView();
        lightboxModal.classList.remove('is-hidden');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        if (!lightboxModal) return;
        lightboxModal.classList.add('is-hidden');
        document.body.style.overflow = '';
    }

    function updateLightboxView() {
        const current = lightboxItems[currentLightboxIndex];
        if (!current) return;
        lightboxImage.src = current.src;
        lightboxTitle.textContent = current.title || '';
        lightboxCaption.textContent = current.caption || '';

        const showNav = lightboxItems.length > 1;
        if (lightboxPrevBtn) lightboxPrevBtn.style.display = showNav ? 'flex' : 'none';
        if (lightboxNextBtn) lightboxNextBtn.style.display = showNav ? 'flex' : 'none';
    }

    function stepLightbox(delta) {
        if (!lightboxItems.length) return;
        currentLightboxIndex = (currentLightboxIndex + delta + lightboxItems.length) % lightboxItems.length;
        updateLightboxView();
    }

    if (lightboxPrevBtn) {
        lightboxPrevBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            stepLightbox(-1);
        });
    }

    if (lightboxNextBtn) {
        lightboxNextBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            stepLightbox(1);
        });
    }

    if (lightboxCloseBtn) lightboxCloseBtn.addEventListener('click', closeLightbox);
    if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);

    document.addEventListener('keydown', (e) => {
        if (!lightboxModal || lightboxModal.classList.contains('is-hidden')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') stepLightbox(-1);
        if (e.key === 'ArrowRight') stepLightbox(1);
    });

    // =====================================================================
    // 3. SLIDER DE PRESENTACIÓN DE INICIO
    //    Edita aquí los textos que acompañan cada diapositiva del slider.
    //    Las imágenes correspondientes van en index.html (#sliderWrapperContainer).
    // =====================================================================
    let startHeroAutoPlayFunc = null;
    let stopHeroAutoPlayFunc = null;

    function initHeroSlider() {
        const heroSlides = document.querySelectorAll('#heroSliderSection .slide-item');
        const heroDotsContainer = document.getElementById('heroDots');
        const heroPrevBtn = document.getElementById('heroPrevBtn');
        const heroNextBtn = document.getElementById('heroNextBtn');
        const sliderWrapper = document.getElementById('sliderWrapperContainer');

        if (!heroSlides.length) return;

        let currentHeroSlide = 0;
        let heroAutoInterval = null;
        const HERO_AUTOPLAY_DELAY = 5000;

        const heroTexts = [
            { title: "El Primer Edificio Verde de Nicaragua", desc: "Certificado en Eficiencia Energética y Sostenibilidad." },
            { title: "Soluciones Integrales Cuman Energy", desc: "Innovación y tecnología limpia al alcance de todos." },
            { title: "Soluciones Felicity Solar para cada necesidad energética", desc: "Equipos robustos de alto rendimiento para proyectos comerciales demandantes." },
            { title: "Por un Mejor Futuro", desc: "Nuestros aliados en esta revolución." }
        ];

        if (heroDotsContainer) {
            heroDotsContainer.innerHTML = '';
            heroSlides.forEach((_, idx) => {
                const dot = document.createElement('span');
                dot.className = `dot ${idx === 0 ? 'active' : ''}`;
                dot.setAttribute('data-slide', idx);
                dot.addEventListener('click', () => {
                    showHeroSlide(idx);
                    startHeroAutoPlay();
                });
                heroDotsContainer.appendChild(dot);
            });
        }

        function showHeroSlide(index) {
            const dots = document.querySelectorAll('#heroDots .dot');
            const titleEl = document.getElementById('heroCaptionTitle');
            const descEl = document.getElementById('heroCaptionDesc');

            heroSlides.forEach((slide, idx) => slide.classList.toggle('active', idx === index));
            dots.forEach((dot, idx) => dot.classList.toggle('active', idx === index));

            if (heroTexts[index] && titleEl && descEl) {
                titleEl.textContent = heroTexts[index].title;
                descEl.textContent = heroTexts[index].desc;
            }
            currentHeroSlide = index;
        }

        function nextHeroSlide() { showHeroSlide((currentHeroSlide + 1) % heroSlides.length); }
        function prevHeroSlide() { showHeroSlide((currentHeroSlide - 1 + heroSlides.length) % heroSlides.length); }

        function startHeroAutoPlay() {
            stopHeroAutoPlay();
            if (heroSlides.length > 1) heroAutoInterval = setInterval(nextHeroSlide, HERO_AUTOPLAY_DELAY);
        }

        function stopHeroAutoPlay() {
            if (heroAutoInterval) { clearInterval(heroAutoInterval); heroAutoInterval = null; }
        }

        startHeroAutoPlayFunc = startHeroAutoPlay;
        stopHeroAutoPlayFunc = stopHeroAutoPlay;

        if (heroNextBtn) heroNextBtn.onclick = () => { nextHeroSlide(); startHeroAutoPlay(); };
        if (heroPrevBtn) heroPrevBtn.onclick = () => { prevHeroSlide(); startHeroAutoPlay(); };

        if (sliderWrapper) {
            sliderWrapper.onmouseenter = stopHeroAutoPlay;
            sliderWrapper.onmouseleave = startHeroAutoPlay;
        }

        showHeroSlide(0);
        startHeroAutoPlay();
    }

    function startHeroAutoPlay() { if (startHeroAutoPlayFunc) startHeroAutoPlayFunc(); }
    function stopHeroAutoPlay() { if (stopHeroAutoPlayFunc) stopHeroAutoPlayFunc(); }

    // =====================================================================
    // 4. TARJETAS EXPANDIBLES POR CATEGORÍA EN INICIO
    // =====================================================================
    function initCategoryExpandingSliders() {
        const stages = document.querySelectorAll('[data-cat-slider]');

        stages.forEach(stage => {
            const track = stage.querySelector('.expanding-cat-track');
            const prevBtn = stage.querySelector('.cat-exp-arrow.prev');
            const nextBtn = stage.querySelector('.cat-exp-arrow.next');
            if (!track) return;

            function moveNext() {
                const cards = track.querySelectorAll('.cat-exp-card');
                if (cards.length > 1) track.appendChild(cards[0]);
            }

            function movePrev() {
                const cards = track.querySelectorAll('.cat-exp-card');
                if (cards.length > 1) track.prepend(cards[cards.length - 1]);
            }

            if (nextBtn) nextBtn.addEventListener('click', (e) => { e.stopPropagation(); moveNext(); });
            if (prevBtn) prevBtn.addEventListener('click', (e) => { e.stopPropagation(); movePrev(); });

            track.addEventListener('click', (e) => {
                if (e.target.closest('.btn-ver-proyecto')) return;
                const clickedCard = e.target.closest('.cat-exp-card');
                if (!clickedCard) return;
                const cards = Array.from(track.querySelectorAll('.cat-exp-card'));
                const pos = cards.indexOf(clickedCard);
                if (pos > 0) {
                    for (let i = 0; i < pos; i++) moveNext();
                }
            });
        });

        document.querySelectorAll('.btn-ver-proyecto').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const projKey = btn.getAttribute('data-project');
                openProjectInAbout(projKey);
            });
        });
    }

    // =====================================================================
    // 5. DATOS DE PRODUCTOS FELICITYSOLAR
    //    En cada prodX -> images: [...] pones las fotos de galería del equipo.
    //    En pdf: '...' pones la ruta de su ficha técnica PDF.
    // =====================================================================
    const felicityData = {
        prod1: {
            title: "Inversor Híbrido IVGM3~12kW-P3G2",
            subtitle: "Especificaciones detalladas de IVGM3~12kW-P3G2",
            pdf: "pdf/Datasheet.pdf",
            images: [
                "img/products/inversor_transicion1_2.png",
                "img/products/inversor_transicion1_3.png",
                "img/products/inversor_transicion1_4.png",
                "img/products/inversor_transicion1_5.png"
            ],
            distinguish: [
                { title: "Híbrido Trifásico + Onda Sinusoidal Pura", desc: "Inversor híbrido de 230/400V para autoconsumo, energía de respaldo e inyección a la red.", highlight: true },
                { title: "4 Entradas Fotovoltaicas + 2 MPPT", desc: "Admite un sobredimensionamiento fotovoltaico de hasta 1,6 veces.", highlight: false },
                { title: "Hasta 240 A", desc: "Corriente máxima de carga y descarga de la batería.", highlight: false }
            ],
            specs: [
                { label: "Potencia nominal entrada/salida CA", val: "12 kW / 10 kW / 8 kW / 6 kW" },
                { label: "Tensión de CA relacionada", val: "220/380, 230/400 V CA" },
                { label: "Rango de voltaje del MPPT", val: "200 ~ 650 V" },
                { label: "Grado de Protección", val: "IP65" }
            ]
        },
        prod2: {
            title: "Inversor Híbrido IVGM8~25kW-P3G3",
            subtitle: "Especificaciones detalladas de IVGM8~25kW-P3G3",
            pdf: "pdf/Catálogo 2026.pdf",
            images: [
                "img/products/IVGM8~25kW-P3G3.png",
                "img/products/inversor_transicion2_1.png",
                "img/products/inversor_transicion2_2.png",
                "img/products/inversor_transicion2_3.png",
                "img/products/inversor_transicion2_4.png",
                "img/products/inversor_transicion2_6.png"
            ],
            distinguish: [{ title: "Máxima Capacidad Trifásica", desc: "Ideal para grandes comercios e industrias de alta demanda.", highlight: true }],
            specs: [{ label: "Potencia Nominal", val: "8 kW a 25 kW" }, { label: "Rango MPPT", val: "200 ~ 850 V" }]
        },
        prod3: {
            title: "Batería de Litio FLA 48171-EU",
            subtitle: "Especificaciones de Batería FLA 48171-EU",
            pdf: "pdf/Catálogo 2026.pdf",
            images: ["img/products/bateria_trancicion_1.png", "img/products/inversor_transicion_12.png"],
            distinguish: [{ title: "Tecnología LiFePO4", desc: "Alta seguridad y más de 6000 ciclos de vida útil.", highlight: true }],
            specs: [{ label: "Tensión Nominal", val: "48 V / 51.2 V" }, { label: "Capacidad", val: "171 Ah / 200 Ah" }]
        },
        prod4: {
            title: "Batería de Litio FLA 48314-EU",
            subtitle: "Especificaciones de Batería FLA 48314-EU",
            pdf: "pdf/Catálogo 2026.pdf",
            images: ["img/products/bateria trancicion 2.png", "img/products/bateria trancicion 2-1.png"],
            distinguish: [{ title: "Alta Densidad Energética", desc: "Almacenamiento masivo compacto para respaldo extendido.", highlight: true }],
            specs: [{ label: "Tensión Nominal", val: "48 V" }, { label: "Capacidad Nominal", val: "314 Ah" }]
        }
    };

    // =====================================================================
    // 6. DATOS DE PROYECTOS EN "ACERCA DE CUMAN"
    //    Cada proyecto tiene su galería images: [{ src: '...', caption: '...' }]
    //    que se muestra en Acerca de Cuman y se abre en el Lightbox al tocarla.
    // =====================================================================
    const projectsData = {
        proj1: {
            category: "Solar Industrial",
            title: "Universidad Americana (UAM) Una Universidad Verde en Nicaragua",
            summary: "Implementación integral de generación limpia interconectada a la red, logrando reducir significativamente la demanda energética convencional y las emisiones de CO2.",
            images: [
                { src: "img/projects/uan-1.JPG", caption: "437 paneles solares en el parqueo de los Edificios." },
                { src: "img/projects/uam-2.PNG", caption: "Placas fotovoltaicas alimentando los Edificios." },
                { src: "img/projects/uam-3.PNG", caption: "Ampliación progresiva y monitoreo energético." }
            ],
            details: [
                { heading: "Alcance Técnico del Proyecto", text: "Cubrir aproximadamente el 50% del consumo eléctrico del campus." },
                { heading: "Impacto y Sostenibilidad", text: "Disminuye la dependencia de generación fósil y reduce la huella de carbono institucional." }
            ]
        },
        proj2: {
            category: "Solar Industrial",
            title: "Hospital Bautista de Managua",
            summary: "El Hospital Bautista de Managua tiene el techo solar más grande y moderno.",
            images: [
                { src: "img/projects/bautista1-2.JPG", caption: "Más de 1.200 paneles solares en su techado." },
                { src: "img/projects/bautista1-3.JPG", caption: "Ahorros significativos en energía y CO₂ emitido." }
            ],
            details: [
                { heading: "Generación Fotovoltaica", text: "Mejora la calidad de vida de pacientes y personal." }
            ]
        },
        proj3: {
            category: "Solar Residencial",
            title: "Sistema Solar Domiciliar",
            summary: "Bello Horizonte Managua.",
            images: [
                { src: "img/projects/domiciliar BH1-3.PNG", caption: "Sistema Híbrido con Almacenamiento con Baterías." },
                { src: "img/projects/domiciliar BH1-2.PNG", caption: "Monitoreo del Sistema las 24 horas." }
            ],
            details: [
                { heading: "Eficiencia Energética", text: "Aprovechamiento directo de la radiación solar." }
            ]
        },
        proj4: {
            category: "Lavandería Industrial",
            title: "Planta de Lavado y Secado Hospitalario",
            summary: "Instalación de lavadoras de montaje suave de alta extracción y secadoras industriales.",
            images: [
                { src: "img/laundry/lavadora_2.png", caption: "Lavadora industrial de montaje suave Serie E." },
                { src: "img/laundry/secadora_1.png", caption: "Secadora industrial de alta capacidad." }
            ],
            details: [
                { heading: "Ahorro de Agua y Energía", text: "Tecnología de extracción de alta velocidad." }
            ]
        },
        proj5: {
            category: "Calentadores de Agua",
            title: "Sistemas Térmicos Solares y Calentadores de Paso",
            summary: "Soluciones eficientes de calentamiento de agua residencial, hotelero e industrial con tecnología Chromagen y Rinnai.",
            images: [
                { src: "img/heaters/TERMOSIFON.png", caption: "Sistema solar térmico Chromagen Termosifón." },
                { src: "img/heaters/calentador_V53e.png", caption: "Calentador a gas de paso continuo Rinnai." }
            ],
            details: [
                { heading: "Ahorro Energético Comprobado", text: "Aprovechamiento óptimo de radiación solar térmica y combustión modulante de alta eficiencia." }
            ]
        },
        proj6: {
            category: "Sistemas de Filtrado de Agua",
            title: "Soluciones de Filtración y Calidad del Agua",
            summary: "Sistemas de filtración para hogares, comercios e instalaciones con alta exigencia operativa.",
            images: [
                { src: "img/brand/productos.png", caption: "Configuración de filtrado para agua limpia y segura." },
                { src: "img/brand/acerca-de_cuman.png", caption: "Soporte técnico integral en todo Nicaragua." }
            ],
            details: [
                { heading: "Protección y Rendimiento", text: "Ayuda a mantener la calidad del agua y proteger equipos sensibles." }
            ]
        }
    };

    // =====================================================================
    // 7. MOTOR DE NAVEGACIÓN ENTRE PANELES Y RENDERIZADO DE PROYECTOS
    // =====================================================================
    const heroSliderSection = document.getElementById('heroSliderSection');
    const felicitySection = document.getElementById('felicitySection');
    const felicityDetailView = document.getElementById('felicityDetailView');
    const felicityDetailTitle = document.getElementById('felicityDetailTitle');
    const felicityDistinguishGrid = document.getElementById('felicityDistinguishGrid');
    const felicitySpecsSubtitle = document.getElementById('felicitySpecsSubtitle');
    const felicityMainImage = document.getElementById('felicityMainImage');
    const felicityThumbnails = document.getElementById('felicityThumbnails');
    const felicityTableBody = document.getElementById('felicityTableBody');
    const felicityPdfBtn = document.getElementById('felicityPdfBtn');

    const btnPrevImg = document.getElementById('btnPrevImg');
    const btnNextImg = document.getElementById('btnNextImg');

    const catalogGrid = document.getElementById('catalogGrid');
    const solarBrandsGrid = document.getElementById('solarBrandsGrid');
    const longiDetails = document.getElementById('longiDetails');
    const brandsGrid = document.getElementById('brandsGrid');
    const rinnaiSection = document.getElementById('rinnaiSection');
    const titanSection = document.getElementById('titanSection');
    const chromagenSection = document.getElementById('chromagenSection');
    const lavanderiaSection = document.getElementById('lavanderiaSection');
    const filtradoSection = document.getElementById('filtradoSection');
    const aboutSection = document.getElementById('aboutSection');
    const contactSection = document.getElementById('contactSection');

    const allPanels = document.querySelectorAll('.view-panel');
    const allSubPanels = document.querySelectorAll('.subview-panel');

    let currentImages = [];
    let currentImgIndex = 0;
    let autoPlayInterval = null;
    const AUTOPLAY_DELAY = 3500;

    function hideAllPanels() {
        allPanels.forEach(panel => panel.classList.add('is-hidden'));
        allSubPanels.forEach(subPanel => subPanel.classList.add('is-hidden'));
        stopAutoPlay();
        stopHeroAutoPlay();
    }

    function showPanel(panelElement) {
        if (panelElement) panelElement.classList.remove('is-hidden');
    }

    function openProjectInAbout(targetProjKey = null) {
        const container = document.getElementById('aboutProjectsContainer');
        if (container) {
            container.innerHTML = '';

            Object.keys(projectsData).forEach(key => {
                const proj = projectsData[key];
                const card = document.createElement('div');
                card.className = 'glass-project-individual-card';
                card.id = `project-card-${key}`;

                const detailsHtml = proj.details.map(block => `
                    <div class="proj-desc-block">
                        <h4>${block.heading}</h4>
                        <p>${block.text}</p>
                    </div>
                `).join('');

                card.innerHTML = `
                    <div class="individual-card-header">
                        <span class="detail-category-tag">${proj.category}</span>
                    </div>
                    <h2 class="individual-proj-title">${proj.title}</h2>
                    <p class="individual-proj-summary">${proj.summary}</p>
                    <div class="about-proj-gallery"></div>
                    <div class="about-proj-descriptions">${detailsHtml}</div>
                `;

                const galleryEl = card.querySelector('.about-proj-gallery');
                const projectGalleryList = proj.images.map(img => ({
                    src: img.src,
                    title: proj.title,
                    caption: img.caption
                }));

                proj.images.forEach((imgObj, imgIdx) => {
                    const item = document.createElement('div');
                    item.className = 'proj-gallery-item';
                    item.innerHTML = `
                        <div class="proj-gallery-img-container">
                            <img src="${imgObj.src}" alt="${proj.title}" onerror="this.src='img/brand/fondo.jpg'">
                            <span class="zoom-hint-badge">&#128269; Ampliar</span>
                        </div>
                        <div class="proj-gallery-caption">${imgObj.caption}</div>
                    `;
                    item.addEventListener('click', () => openLightbox(projectGalleryList, imgIdx));
                    galleryEl.appendChild(item);
                });

                container.appendChild(card);
            });
        }

        hideAllPanels();
        setActiveNav('navNosotros');
        changeBackground(FONDOS.acerca);
        showPanel(aboutSection);

        if (targetProjKey) {
            setTimeout(() => {
                const targetCard = document.getElementById(`project-card-${targetProjKey}`);
                if (targetCard) targetCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
        } else {
            scrollToTopSmooth();
        }
    }

    function loadFelicityProduct(prodKey) {
        const data = felicityData[prodKey];
        if (!data) return;

        felicityDetailTitle.textContent = data.title;
        felicitySpecsSubtitle.textContent = data.subtitle;
        felicityPdfBtn.href = data.pdf;

        felicityDistinguishGrid.innerHTML = '';
        data.distinguish.forEach(item => {
            const card = document.createElement('div');
            card.className = `distinguish-card ${item.highlight ? 'highlight-cuman' : ''}`;
            card.innerHTML = `<h4>${item.title}</h4><p>${item.desc}</p>`;
            felicityDistinguishGrid.appendChild(card);
        });

        felicityTableBody.innerHTML = '';
        data.specs.forEach(spec => {
            const row = document.createElement('tr');
            row.innerHTML = `<td>${spec.label}</td><td>${spec.val}</td>`;
            felicityTableBody.appendChild(row);
        });

        currentImages = data.images;
        currentImgIndex = 0;
        updateGalleryImage();
        startAutoPlay();

        hideAllPanels();
        showPanel(felicityDetailView);
        scrollToTopSmooth();
    }

    function updateGalleryImage() {
        if (!currentImages || currentImages.length === 0) return;

        felicityMainImage.style.opacity = '0.3';
        setTimeout(() => {
            felicityMainImage.src = currentImages[currentImgIndex];
            felicityMainImage.style.opacity = '1';
        }, 150);

        felicityThumbnails.innerHTML = '';
        currentImages.forEach((imgSrc, idx) => {
            const thumb = document.createElement('img');
            thumb.src = imgSrc;
            thumb.className = `thumb-item ${idx === currentImgIndex ? 'active' : ''}`;
            thumb.addEventListener('click', () => {
                currentImgIndex = idx;
                updateGalleryImage();
                resetAutoPlay();
            });
            felicityThumbnails.appendChild(thumb);
        });
    }

    function nextImage() { if (currentImages.length > 1) { currentImgIndex = (currentImgIndex + 1) % currentImages.length; updateGalleryImage(); } }
    function prevImage() { if (currentImages.length > 1) { currentImgIndex = (currentImgIndex - 1 + currentImages.length) % currentImages.length; updateGalleryImage(); } }
    function startAutoPlay() { stopAutoPlay(); if (currentImages.length > 1) autoPlayInterval = setInterval(nextImage, AUTOPLAY_DELAY); }
    function stopAutoPlay() { if (autoPlayInterval) { clearInterval(autoPlayInterval); autoPlayInterval = null; } }
    function resetAutoPlay() { stopAutoPlay(); startAutoPlay(); }

    if (btnNextImg) btnNextImg.addEventListener('click', () => { nextImage(); resetAutoPlay(); });
    if (btnPrevImg) btnPrevImg.addEventListener('click', () => { prevImage(); resetAutoPlay(); });

    const bindEvent = (id, event, callback) => {
        const el = document.getElementById(id);
        if (el) el.addEventListener(event, callback);
    };

    // Enlaces del Menú Principal
    bindEvent('navInicio', 'click', (e) => {
        e.preventDefault();
        hideAllPanels();
        setActiveNav('navInicio');
        changeBackground(FONDOS.inicio);
        showPanel(heroSliderSection);
        startHeroAutoPlay();
        scrollToTopSmooth();
    });

    bindEvent('navProductos', 'click', (e) => {
        e.preventDefault();
        hideAllPanels();
        setActiveNav('navProductos');
        changeBackground(FONDOS.productos);
        showPanel(catalogGrid);
        scrollToTopSmooth();
    });

    bindEvent('navNosotros', 'click', (e) => {
        e.preventDefault();
        openProjectInAbout(null);
    });

    bindEvent('navContacto', 'click', (e) => {
        e.preventDefault();
        hideAllPanels();
        setActiveNav('navContacto');
        changeBackground(FONDOS.contacto);
        showPanel(contactSection);
        scrollToTopSmooth();
    });

    // Navegación interna de Productos
    bindEvent('btnSelectEnergiaSolar', 'click', () => { hideAllPanels(); changeBackground(FONDOS.solar); showPanel(solarBrandsGrid); scrollToTopSmooth(); });
    bindEvent('btnBrandLongi', 'click', () => { hideAllPanels(); showPanel(longiDetails); scrollToTopSmooth(); });
    bindEvent('btnBrandFelicity', 'click', () => { hideAllPanels(); showPanel(felicitySection); scrollToTopSmooth(); });
    bindEvent('btnSelectCalentadores', 'click', () => { hideAllPanels(); changeBackground(FONDOS.calentadores); showPanel(brandsGrid); scrollToTopSmooth(); });
    bindEvent('btnBrandRinnai', 'click', () => { hideAllPanels(); showPanel(rinnaiSection); showPanel(document.getElementById('rinnaiTypeSelector')); scrollToTopSmooth(); });
    bindEvent('btnRinnaiExternos', 'click', () => { hideAllPanels(); showPanel(rinnaiSection); showPanel(document.getElementById('rinnaiExternosList')); scrollToTopSmooth(); });
    bindEvent('btnRinnaiInternos', 'click', () => { hideAllPanels(); showPanel(rinnaiSection); showPanel(document.getElementById('rinnaiInternosList')); scrollToTopSmooth(); });
    bindEvent('btnBrandNiagaraTitan', 'click', () => { hideAllPanels(); showPanel(titanSection); scrollToTopSmooth(); });
    bindEvent('btnBrandChromagen', 'click', () => { hideAllPanels(); showPanel(chromagenSection); showPanel(document.getElementById('chromagenTypeSelector')); scrollToTopSmooth(); });
    bindEvent('btnChromagenTermosifon', 'click', () => { hideAllPanels(); showPanel(chromagenSection); showPanel(document.getElementById('chromagenTermosifonList')); scrollToTopSmooth(); });
    bindEvent('btnChromagenForzados', 'click', () => { hideAllPanels(); showPanel(chromagenSection); showPanel(document.getElementById('chromagenForzadosList')); scrollToTopSmooth(); });
    bindEvent('btnSelectLavanderia', 'click', () => { hideAllPanels(); changeBackground(FONDOS.lavanderia); showPanel(lavanderiaSection); showPanel(document.getElementById('lavanderiaTypeSelector')); scrollToTopSmooth(); });
    bindEvent('btnLavanderiaLavadoras', 'click', () => { hideAllPanels(); showPanel(lavanderiaSection); showPanel(document.getElementById('lavadorasList')); scrollToTopSmooth(); });
    bindEvent('btnLavanderiaSecadoras', 'click', () => { hideAllPanels(); showPanel(lavanderiaSection); showPanel(document.getElementById('secadorasList')); scrollToTopSmooth(); });
    bindEvent('btnSelectFiltrado', 'click', () => { hideAllPanels(); changeBackground(FONDOS.filtrado); showPanel(filtradoSection); scrollToTopSmooth(); });

    bindEvent('btnFelicityProd1', 'click', () => loadFelicityProduct('prod1'));
    bindEvent('btnFelicityProd2', 'click', () => loadFelicityProduct('prod2'));
    bindEvent('btnFelicityProd3', 'click', () => loadFelicityProduct('prod3'));
    bindEvent('btnFelicityProd4', 'click', () => loadFelicityProduct('prod4'));

    bindEvent('btnBackToHomeFromAbout', 'click', () => {
        hideAllPanels();
        setActiveNav('navInicio');
        changeBackground(FONDOS.inicio);
        showPanel(heroSliderSection);
        startHeroAutoPlay();
        scrollToTopSmooth();
    });

    bindEvent('btnBackToMainCatalogFromSolar', 'click', () => { hideAllPanels(); changeBackground(FONDOS.productos); showPanel(catalogGrid); });
    bindEvent('btnBackToSolarBrandsFromLongi', 'click', () => { hideAllPanels(); showPanel(solarBrandsGrid); });
    bindEvent('btnBackToSolarBrandsFromFelicity', 'click', () => { hideAllPanels(); showPanel(solarBrandsGrid); });
    bindEvent('btnBackToFelicityGrid', 'click', () => { hideAllPanels(); showPanel(felicitySection); });
    bindEvent('btnBackToMainCatalog', 'click', () => { hideAllPanels(); changeBackground(FONDOS.productos); showPanel(catalogGrid); });
    bindEvent('btnBackToBrandsFromRinnai', 'click', () => { hideAllPanels(); showPanel(brandsGrid); });
    bindEvent('btnBackToRinnaiTypesExt', 'click', () => { hideAllPanels(); showPanel(rinnaiSection); showPanel(document.getElementById('rinnaiTypeSelector')); });
    bindEvent('btnBackToRinnaiTypesInt', 'click', () => { hideAllPanels(); showPanel(rinnaiSection); showPanel(document.getElementById('rinnaiTypeSelector')); });
    bindEvent('btnBackToBrandsFromTitan', 'click', () => { hideAllPanels(); showPanel(brandsGrid); });
    bindEvent('btnBackToBrandsFromChromagen', 'click', () => { hideAllPanels(); showPanel(brandsGrid); });
    bindEvent('btnBackToChromagenTypesTerm', 'click', () => { hideAllPanels(); showPanel(chromagenSection); showPanel(document.getElementById('chromagenTypeSelector')); });
    bindEvent('btnBackToChromagenTypesForz', 'click', () => { hideAllPanels(); showPanel(chromagenSection); showPanel(document.getElementById('chromagenTypeSelector')); });
    bindEvent('btnBackToMainFromLavanderia', 'click', () => { hideAllPanels(); changeBackground(FONDOS.productos); showPanel(catalogGrid); });
    bindEvent('btnBackToLavanderiaFromLavadoras', 'click', () => { hideAllPanels(); showPanel(lavanderiaSection); showPanel(document.getElementById('lavanderiaTypeSelector')); });
    bindEvent('btnBackToLavanderiaFromSecadoras', 'click', () => { hideAllPanels(); showPanel(lavanderiaSection); showPanel(document.getElementById('lavanderiaTypeSelector')); });
    bindEvent('btnBackToMainFromFiltrado', 'click', () => { hideAllPanels(); changeBackground(FONDOS.productos); showPanel(catalogGrid); });

    // Formulario de Contacto
    const contactForm = document.getElementById('contactQuoteForm');
    const contactStatus = document.getElementById('contactFormStatus');
    if (contactForm && contactStatus) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nameInput = document.getElementById('contactName');
            const phoneInput = document.getElementById('contactPhone');
            const categorySelect = document.getElementById('contactCategory');

            if (!nameInput.value.trim() || !phoneInput.value.trim()) {
                contactStatus.textContent = "Por favor completa tu nombre y teléfono para contactarte.";
                return;
            }

            contactStatus.textContent = `Solicitud registrada para ${nameInput.value.trim()} (${categorySelect.value}). Cuando conectemos correo o WhatsApp, enviará directo al equipo.`;
            contactForm.reset();
        });
    }

    // Inicialización al cargar la página
    function initApp() {
        initHeroSlider();
        initCategoryExpandingSliders();
        hideAllPanels();
        setActiveNav('navInicio');
        if (bgLayer) {
            bgLayer.style.backgroundImage = `url('${FONDOS.inicio}')`;
            currentBgUrl = FONDOS.inicio;
        }
        showPanel(heroSliderSection);
        startHeroAutoPlay();
    }

    initApp();
});
