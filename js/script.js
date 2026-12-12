document.addEventListener('DOMContentLoaded', () => {

    // =====================================================================
    // 1. FONDOS DE TRANSICIÓN POR OPCIÓN (INICIO, PRODUCTOS, ACERCA, CONTACTO)
    // =====================================================================
    const FONDOS = {
        inicio:       'img/brand/inicio.jpg',
        productos:    'img/brand/acerca-de_cuman.png',
        acerca:       'img/brand/productos.png',
        contacto:     'img/brand/contacto.jpg',
        solar:        'img/brand/acerca-de_cuman.png',
        calentadores: 'img/brand/acerca-de_cuman.png',
        lavanderia:   'img/brand/acerca-de_cuman.png',
        filtrado:     'img/brand/acerca-de_cuman.png'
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
    // =====================================================================
    const felicityData = {
        prod1: {
            title: "Inversor Híbrido IVGM3~12kW-P3G2",
            subtitle: "Especificaciones detalladas de IVGM3~12kW-P3G2",
            pdf: "pdf/Datasheet.pdf",
            images: [
                "img/products/inversor_transicion_1.png",
                "img/products/inversor_transicion_1_2.png",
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
            images: ["img/products/bateria_trancicion_1.png", "img/products/bateria_trancicion1_3.png", "img/products/bateria_trancicion1_4.png", "img/products/bateria_trancicion_1_2.png"],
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
    // =====================================================================
    const projectsData = {
        proj1: {
            category: "Solar Industrial",
            title: "Universidad Americana (UAM) Una Universidad Verde en Nicaragua",
            summary: "Implementación integral de generación limpia interconectada a la red, logrando reducir significativamente la demanda energética convencional y las emisiones de CO2.",
            images: [
                { src: "img/projects/uam_1.png", caption: "437 paneles solares en el parqueo de los Edificios." },
                { src: "img/projects/uam_2.png", caption: "Placas fotovoltaicas alimentando los Edificios." },
                { src: "img/projects/uam_3.png", caption: "Ampliación progresiva y monitoreo energético." }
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
                { src: "img/projects/bautista_1.png", caption: "Más de 1.200 paneles solares en su techado." },
                { src: "img/projects/bautiasta_2.png", caption: "Ahorros significativos en energía y CO₂ emitido." }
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
                { src: "img/projects/domiciliar_bh3.png", caption: "Sistema Híbrido con Almacenamiento con Baterías." },
                { src: "img/projects/domiciliar_bh1.png", caption: "Monitoreo del Sistema las 24 horas." }
            ],
            details: [
                { heading: "Eficiencia Energética", text: "Aprovechamiento directo de la radiación solar." }
            ]
        },
        proj9: {
            category: "Solar Residencial",
            title: "Sistema Solar Domiciliar",
            summary: "Pacífico de Nicaragua, Masachapa.",
            images: [
                { src: "img/projects/solar_pacifico.png", caption: "Sistema Híbrido con Almacenamiento con Baterías." },
                { src: "img/projects/solar_pacifico.png", caption: "Monitoreo del Sistema las 24 horas." }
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
                { src: "img/projects/filtro_recidencial.png", caption: "Configuración de filtrado para agua limpia y segura." },
                { src: "img/projects/filtorso_de_agua.png", caption: "Soporte técnico integral en todo Nicaragua." }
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
    bindEvent('btnSelectEnergiaSolar', 'click', () => { hideAllPanels(); setActiveNav('navProductos'); changeBackground(FONDOS.solar); showPanel(solarBrandsGrid); scrollToTopSmooth(); });
    bindEvent('btnBrandLongi', 'click', () => { hideAllPanels(); setActiveNav('navProductos'); showPanel(longiDetails); scrollToTopSmooth(); });
    bindEvent('btnBrandFelicity', 'click', () => { hideAllPanels(); setActiveNav('navProductos'); showPanel(felicitySection); scrollToTopSmooth(); });
    bindEvent('btnSelectCalentadores', 'click', () => { hideAllPanels(); setActiveNav('navProductos'); changeBackground(FONDOS.calentadores); showPanel(brandsGrid); scrollToTopSmooth(); });
    bindEvent('btnBrandRinnai', 'click', () => { hideAllPanels(); showPanel(rinnaiSection); showPanel(document.getElementById('rinnaiTypeSelector')); scrollToTopSmooth(); });
    bindEvent('btnRinnaiExternos', 'click', () => { hideAllPanels(); showPanel(rinnaiSection); showPanel(document.getElementById('rinnaiExternosList')); scrollToTopSmooth(); });
    bindEvent('btnRinnaiInternos', 'click', () => { hideAllPanels(); showPanel(rinnaiSection); showPanel(document.getElementById('rinnaiInternosList')); scrollToTopSmooth(); });
    bindEvent('btnBrandNiagaraTitan', 'click', () => { hideAllPanels(); showPanel(titanSection); scrollToTopSmooth(); });
    bindEvent('btnBrandChromagen', 'click', () => { hideAllPanels(); showPanel(chromagenSection); showPanel(document.getElementById('chromagenTypeSelector')); scrollToTopSmooth(); });
    bindEvent('btnChromagenTermosifon', 'click', () => { hideAllPanels(); showPanel(chromagenSection); showPanel(document.getElementById('chromagenTermosifonList')); scrollToTopSmooth(); });
    bindEvent('btnChromagenForzados', 'click', () => { hideAllPanels(); showPanel(chromagenSection); showPanel(document.getElementById('chromagenForzadosList')); scrollToTopSmooth(); });
    bindEvent('btnSelectLavanderia', 'click', () => { hideAllPanels(); setActiveNav('navProductos'); changeBackground(FONDOS.lavanderia); showPanel(lavanderiaSection); showPanel(document.getElementById('lavanderiaTypeSelector')); scrollToTopSmooth(); });
    bindEvent('btnLavanderiaLavadoras', 'click', () => { hideAllPanels(); showPanel(lavanderiaSection); showPanel(document.getElementById('lavadorasList')); scrollToTopSmooth(); });
    bindEvent('btnLavanderiaSecadoras', 'click', () => { hideAllPanels(); showPanel(lavanderiaSection); showPanel(document.getElementById('secadorasList')); scrollToTopSmooth(); });
    bindEvent('btnSelectFiltrado', 'click', () => { hideAllPanels(); setActiveNav('navProductos'); changeBackground(FONDOS.filtrado); showPanel(filtradoSection); scrollToTopSmooth(); });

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

    // =====================================================================
    // 8. ASISTENTE VIRTUAL INTERACTIVO POR NIVELES (ENTRENABLE)
    // =====================================================================
    function initGuideBot() {
        const botWindow = document.getElementById('cumanBotWindow');
        const botToggleBtn = document.getElementById('cumanBotToggleBtn');
        const botMinBtn = document.getElementById('cumanBotMinimizeBtn');
        const botMessages = document.getElementById('cumanBotMessages');
        const botQuickActions = document.getElementById('cumanBotQuickActions');
        const botForm = document.getElementById('cumanBotForm');
        const botInput = document.getElementById('cumanBotInput');

        if (!botWindow || !botMessages || !botQuickActions) return;

        /* =================================================================
           GUÍA PARA ENTRENAR AL ASISTENTE DE CUMAN ENERGY:
           -----------------------------------------------------------------
           1. PREGUNTAS FRECUENTES (BOT_KNOWLEDGE_BASE):
              - keywords: palabras clave en minúsculas que el usuario puede escribir.
              - reply: respuesta que dará el asistente.
              - goTo (opcional): nodo de diálogo al que saltará después de responder.

           2. NODOS DE CONVERSACIÓN (BOT_DIALOG_TREE):
              - message: texto que dice el asistente al entrar a esa opción.
              - onEnter (opcional): función que abre automáticamente esa sección en la web.
              - options: lista de botones rápidos con { label: "Texto del botón", next: "nombre_del_nodo" }.
           ================================================================= */

        const BOT_KNOWLEDGE_BASE = [
            {
                keywords: ['hola', 'buenos dias', 'buenas tardes', 'buenas noches', 'saludos', 'inicio', 'menu'],
                reply: "¡Hola! Qué gusto saludarte. Estoy listo para guiarte por nuestras soluciones energéticas e hídricas. ¿Qué te interesa explorar?",
                goTo: 'inicio'
            },
            {
                keywords: ['panel', 'paneles', 'longi', '650w', 'modulo'],
                reply: "Trabajamos con módulos fotovoltaicos LONGi Solar de 650W (modelo LR7-72HVH-645M) con 23.88% de eficiencia. Te abro su ficha técnica.",
                goTo: 'solar_paneles'
            },
            {
                keywords: ['inversor', 'inversores', 'hibrido', 'trifasico', 'ivgm'],
                reply: "Contamos con inversores híbridos Felicitysolar trifásicos de 3 a 12 kW y de 8 a 25 kW con protección IP65. Elige cuál deseas revisar:",
                goTo: 'solar_inversores'
            },
            {
                keywords: ['bateria', 'baterias', 'litio', 'lifepo4', 'almacenamiento', 'respaldo'],
                reply: "Nuestras baterías de litio Felicitysolar LiFePO4 ofrecen más de 6,000 ciclos de vida útil para respaldo 24/7. ¿Cuál capacidad deseas ver?",
                goTo: 'solar_baterias'
            },
            {
                keywords: ['solar', 'fotovoltaico', 'energia solar', 'felicity'],
                reply: "En Energía Solar tenemos paneles, inversores híbridos y baterías de litio. ¿Qué equipo estás buscando?",
                goTo: 'solar'
            },
            {
                keywords: ['rinnai', 'gas', 'paso continuo'],
                reply: "Los calentadores a gas Rinnai ofrecen agua caliente continua con tecnología japonesa. ¿Los necesitas para instalación Exterior o Interior?",
                goTo: 'calentadores_rinnai'
            },
            {
                keywords: ['titan', 'electrico', 'instantaneo'],
                reply: "Te muestro el calentador eléctrico instantáneo Niagara TITAN N-120, ideal para residencias y comercios.",
                goTo: 'calentadores_titan'
            },
            {
                keywords: ['chromagen', 'termosifon', 'forzado', 'solar termico'],
                reply: "Chromagen aprovecha la energía solar térmica para calentar agua. ¿Buscas sistema Termosifón o Forzado?",
                goTo: 'calentadores_chromagen'
            },
            {
                keywords: ['calentador', 'calentadores', 'agua caliente', 'ducha', 'piscina'],
                reply: "En Calentadores de Agua manejamos sistemas a gas, eléctricos y solares térmicos. ¿Cuál tecnología prefieres?",
                goTo: 'calentadores'
            },
            {
                keywords: ['lavadora', 'lavadoras', 'serie e', 'lg'],
                reply: "Te llevo a nuestras Lavadoras Industriales (Comercial LG de 22.5 lbs y Serie E de montaje suave de 20 a 255 lbs).",
                goTo: 'lavanderia_lavadoras'
            },
            {
                keywords: ['secadora', 'secadoras', 'pro-serie'],
                reply: "Te muestro las Secadoras Industriales Pro-Serie II (capacidades de 20 a 205 lbs).",
                goTo: 'lavanderia_secadoras'
            },
            {
                keywords: ['lavanderia', 'lavar', 'hotel', 'hospital'],
                reply: "En Lavandería Industrial equipamos hoteles, clínicas y plantas. ¿Buscas Lavadoras o Secadoras?",
                goTo: 'lavanderia'
            },
            {
                keywords: ['filtro', 'filtros', 'filtrado', 'purifica', 'sedimentos', 'sarro'],
                reply: "Nuestros sistemas de filtrado protegen la salud y alargan la vida útil de tus equipos. ¿Buscas solución Residencial o Comercial?",
                goTo: 'filtrado'
            },
            {
                keywords: ['proyecto', 'proyectos', 'uam', 'bautista', 'masachapa', 'bello horizonte', 'acerca'],
                reply: "Hemos ejecutado proyectos emblemáticos en toda Nicaragua. Te llevo a Acerca de Cuman donde puedes ampliar cada fotografía.",
                goTo: 'proyectos'
            },
            {
                keywords: ['contacto', 'ubicacion', 'direccion', 'telefono', 'whatsapp', 'correo', 'donde estan', 'horario'],
                reply: "Estamos en Carretera a Masaya Km 5.5, Edificio Plaza Centroamérica, Piso 4, Suite 404 (Managua). Tel: +505 2270 2026 / +505 8806 5790 | gventas@cumanenergy.com",
                goTo: 'contacto'
            },
            {
                keywords: ['precio', 'costo', 'cotizar', 'cotizacion', 'presupuesto'],
                reply: "Cada sistema se dimensiona según tu consumo o capacidad requerida. Puedes escribirnos directo por WhatsApp al +505 8806 5790 o al correo gventas@cumanenergy.com para asesoría personalizada.",
                goTo: 'contacto'
            }
        ];

        function navToHome() {
            hideAllPanels();
            setActiveNav('navInicio');
            changeBackground(FONDOS.inicio);
            showPanel(heroSliderSection);
            startHeroAutoPlay();
            scrollToTopSmooth();
        }

        function navToSolarBrands() {
            hideAllPanels();
            setActiveNav('navProductos');
            changeBackground(FONDOS.solar);
            showPanel(solarBrandsGrid);
            scrollToTopSmooth();
        }

        function navToHeatersBrands() {
            hideAllPanels();
            setActiveNav('navProductos');
            changeBackground(FONDOS.calentadores);
            showPanel(brandsGrid);
            scrollToTopSmooth();
        }

        function navToLaundryMenu() {
            hideAllPanels();
            setActiveNav('navProductos');
            changeBackground(FONDOS.lavanderia);
            showPanel(lavanderiaSection);
            showPanel(document.getElementById('lavanderiaTypeSelector'));
            scrollToTopSmooth();
        }

        function navToFilterSection() {
            hideAllPanels();
            setActiveNav('navProductos');
            changeBackground(FONDOS.filtrado);
            showPanel(filtradoSection);
            scrollToTopSmooth();
        }

        function navToContact() {
            hideAllPanels();
            setActiveNav('navContacto');
            changeBackground(FONDOS.contacto);
            showPanel(contactSection);
            scrollToTopSmooth();
        }

        const BOT_DIALOG_TREE = {
            inicio: {
                message: "¡Hola! Bienvenido a Cuman Energy, energía inteligente para toda Nicaragua. ¿Qué categoría o información te gustaría explorar hoy?",
                options: [
                    { label: "☀️ Energía Solar", next: "solar" },
                    { label: "🔥 Calentadores de Agua", next: "calentadores" },
                    { label: "🧺 Lavandería Industrial", next: "lavanderia" },
                    { label: "💧 Filtrado de Agua", next: "filtrado" },
                    { label: "🏗️ Ver Proyectos", next: "proyectos" },
                    { label: "📞 Contacto", next: "contacto" }
                ]
            },
            solar: {
                message: "Excelente elección. En Energía Solar trabajamos con marcas líderes mundiales. ¿Qué equipo estás buscando?",
                onEnter: navToSolarBrands,
                options: [
                    { label: "Paneles Solares (LONGi)", next: "solar_paneles" },
                    { label: "Inversores Híbridos", next: "solar_inversores" },
                    { label: "Baterías de Litio", next: "solar_baterias" },
                    { label: "⬅️ Menú Principal", next: "inicio" }
                ]
            },
            solar_paneles: {
                message: "Aquí tienes el Panel Solar LONGi LR7-72HVH-645M de 650W con 23.88% de eficiencia y su ficha técnica descargable.",
                onEnter: () => {
                    hideAllPanels();
                    setActiveNav('navProductos');
                    changeBackground(FONDOS.solar);
                    showPanel(longiDetails);
                    scrollToTopSmooth();
                },
                options: [
                    { label: "Ver Inversores Híbridos", next: "solar_inversores" },
                    { label: "Ver Baterías de Litio", next: "solar_baterias" },
                    { label: "📞 Solicitar Asesoría", next: "contacto" },
                    { label: "⬅️ Menú Principal", next: "inicio" }
                ]
            },
            solar_inversores: {
                message: "En Felicitysolar contamos con dos líneas de inversores híbridos trifásicos. ¿Cuál capacidad deseas revisar?",
                onEnter: () => {
                    hideAllPanels();
                    setActiveNav('navProductos');
                    changeBackground(FONDOS.solar);
                    showPanel(felicitySection);
                    scrollToTopSmooth();
                },
                options: [
                    { label: "Inversor 3 ~ 12 kW", next: "inv_12kw" },
                    { label: "Inversor 8 ~ 25 kW", next: "inv_25kw" },
                    { label: "Ver Baterías de Litio", next: "solar_baterias" },
                    { label: "⬅️ Volver a Solar", next: "solar" }
                ]
            },
            inv_12kw: {
                message: "Te muestro el Inversor Híbrido IVGM3~12kW-P3G2 (4 entradas FV, 2 MPPT y protección IP65).",
                onEnter: () => loadFelicityProduct('prod1'),
                options: [
                    { label: "Ver Inversor 8~25 kW", next: "inv_25kw" },
                    { label: "Ver Baterías de Litio", next: "solar_baterias" },
                    { label: "📞 Contactar Asesor", next: "contacto" },
                    { label: "⬅️ Menú Principal", next: "inicio" }
                ]
            },
            inv_25kw: {
                message: "Te muestro el Inversor Híbrido IVGM8~25kW-P3G3, ideal para comercios e industrias de alta demanda.",
                onEnter: () => loadFelicityProduct('prod2'),
                options: [
                    { label: "Ver Inversor 3~12 kW", next: "inv_12kw" },
                    { label: "Ver Baterías de Litio", next: "solar_baterias" },
                    { label: "📞 Contactar Asesor", next: "contacto" },
                    { label: "⬅️ Menú Principal", next: "inicio" }
                ]
            },
            solar_baterias: {
                message: "Nuestras baterías de litio LiFePO4 brindan respaldo continuo 24/7. ¿Qué modelo deseas explorar?",
                onEnter: () => {
                    hideAllPanels();
                    setActiveNav('navProductos');
                    changeBackground(FONDOS.solar);
                    showPanel(felicitySection);
                    scrollToTopSmooth();
                },
                options: [
                    { label: "Batería FLA 48171-EU", next: "bat_171" },
                    { label: "Batería FLA 48314-EU", next: "bat_314" },
                    { label: "Ver Inversores", next: "solar_inversores" },
                    { label: "⬅️ Volver a Solar", next: "solar" }
                ]
            },
            bat_171: {
                message: "Aquí tienes las especificaciones de la Batería de Litio FLA 48171-EU (48V / 51.2V, más de 6,000 ciclos).",
                onEnter: () => loadFelicityProduct('prod3'),
                options: [
                    { label: "Ver Batería FLA 48314-EU", next: "bat_314" },
                    { label: "📞 Contactar Asesor", next: "contacto" },
                    { label: "⬅️ Menú Principal", next: "inicio" }
                ]
            },
            bat_314: {
                message: "Aquí tienes la Batería de Litio FLA 48314-EU de alta densidad energética (48V / 314 Ah).",
                onEnter: () => loadFelicityProduct('prod4'),
                options: [
                    { label: "Ver Batería FLA 48171-EU", next: "bat_171" },
                    { label: "📞 Contactar Asesor", next: "contacto" },
                    { label: "⬅️ Menú Principal", next: "inicio" }
                ]
            },
            calentadores: {
                message: "En Calentadores de Agua tenemos opciones para hogar, hoteles e industria. ¿Qué tecnología buscas?",
                onEnter: navToHeatersBrands,
                options: [
                    { label: "Gas de Paso (Rinnai)", next: "calentadores_rinnai" },
                    { label: "Eléctrico (Niagara TITAN)", next: "calentadores_titan" },
                    { label: "Solar Térmico (Chromagen)", next: "calentadores_chromagen" },
                    { label: "⬅️ Menú Principal", next: "inicio" }
                ]
            },
            calentadores_rinnai: {
                message: "Los calentadores a gas Rinnai ofrecen agua caliente ilimitada al instante. ¿Dónde se instalará el equipo?",
                onEnter: () => {
                    hideAllPanels();
                    setActiveNav('navProductos');
                    changeBackground(FONDOS.calentadores);
                    showPanel(rinnaiSection);
                    showPanel(document.getElementById('rinnaiTypeSelector'));
                    scrollToTopSmooth();
                },
                options: [
                    { label: "Modelos Externos", next: "rinnai_ext" },
                    { label: "Modelos Internos", next: "rinnai_int" },
                    { label: "⬅️ Otros Calentadores", next: "calentadores" }
                ]
            },
            rinnai_ext: {
                message: "Estos son los modelos Rinnai para intemperie (V53e y RU98e) con sus fichas PDF.",
                onEnter: () => {
                    hideAllPanels();
                    showPanel(rinnaiSection);
                    showPanel(document.getElementById('rinnaiExternosList'));
                    scrollToTopSmooth();
                },
                options: [
                    { label: "Ver Modelos Internos", next: "rinnai_int" },
                    { label: "📞 Contactar Asesor", next: "contacto" },
                    { label: "⬅️ Menú Principal", next: "inicio" }
                ]
            },
            rinnai_int: {
                message: "Estos son los modelos Rinnai para interior con tiro forzado (V65i y RU98i).",
                onEnter: () => {
                    hideAllPanels();
                    showPanel(rinnaiSection);
                    showPanel(document.getElementById('rinnaiInternosList'));
                    scrollToTopSmooth();
                },
                options: [
                    { label: "Ver Modelos Externos", next: "rinnai_ext" },
                    { label: "📞 Contactar Asesor", next: "contacto" },
                    { label: "⬅️ Menú Principal", next: "inicio" }
                ]
            },
            calentadores_titan: {
                message: "Te muestro el calentador eléctrico instantáneo Niagara TITAN N-120 de bajo consumo en espera.",
                onEnter: () => {
                    hideAllPanels();
                    setActiveNav('navProductos');
                    changeBackground(FONDOS.calentadores);
                    showPanel(titanSection);
                    scrollToTopSmooth();
                },
                options: [
                    { label: "Ver Rinnai (Gas)", next: "calentadores_rinnai" },
                    { label: "Ver Chromagen (Solar)", next: "calentadores_chromagen" },
                    { label: "📞 Contactar Asesor", next: "contacto" },
                    { label: "⬅️ Menú Principal", next: "inicio" }
                ]
            },
            calentadores_chromagen: {
                message: "Chromagen calienta agua con energía solar térmica. ¿Buscas sistema compacto Termosifón o Sistema Forzado?",
                onEnter: () => {
                    hideAllPanels();
                    setActiveNav('navProductos');
                    changeBackground(FONDOS.calentadores);
                    showPanel(chromagenSection);
                    showPanel(document.getElementById('chromagenTypeSelector'));
                    scrollToTopSmooth();
                },
                options: [
                    { label: "Termosifón (150L/300L)", next: "chromagen_term" },
                    { label: "Sistemas Forzados", next: "chromagen_forz" },
                    { label: "⬅️ Otros Calentadores", next: "calentadores" }
                ]
            },
            chromagen_term: {
                message: "Aquí tienes el sistema solar Chromagen Termosifón compacto por circulación natural.",
                onEnter: () => {
                    hideAllPanels();
                    showPanel(chromagenSection);
                    showPanel(document.getElementById('chromagenTermosifonList'));
                    scrollToTopSmooth();
                },
                options: [
                    { label: "Ver Sistemas Forzados", next: "chromagen_forz" },
                    { label: "📞 Contactar Asesor", next: "contacto" },
                    { label: "⬅️ Menú Principal", next: "inicio" }
                ]
            },
            chromagen_forz: {
                message: "Aquí tienes los Sistemas Solares Forzados Chromagen de gran capacidad.",
                onEnter: () => {
                    hideAllPanels();
                    showPanel(chromagenSection);
                    showPanel(document.getElementById('chromagenForzadosList'));
                    scrollToTopSmooth();
                },
                options: [
                    { label: "Ver Termosifón", next: "chromagen_term" },
                    { label: "📞 Contactar Asesor", next: "contacto" },
                    { label: "⬅️ Menú Principal", next: "inicio" }
                ]
            },
            lavanderia: {
                message: "En Lavandería Industrial contamos con equipos de alto rendimiento para operación continua. ¿Buscas lavadoras o secadoras?",
                onEnter: navToLaundryMenu,
                options: [
                    { label: "Lavadoras Industriales", next: "lavanderia_lavadoras" },
                    { label: "Secadoras Industriales", next: "lavanderia_secadoras" },
                    { label: "⬅️ Menú Principal", next: "inicio" }
                ]
            },
            lavanderia_lavadoras: {
                message: "Te muestro nuestras Lavadoras Comerciales LG (22.5 lbs) y Lavadoras de Montaje Suave Serie E (20 a 255 lbs).",
                onEnter: () => {
                    hideAllPanels();
                    setActiveNav('navProductos');
                    changeBackground(FONDOS.lavanderia);
                    showPanel(lavanderiaSection);
                    showPanel(document.getElementById('lavadorasList'));
                    scrollToTopSmooth();
                },
                options: [
                    { label: "Ver Secadoras Industriales", next: "lavanderia_secadoras" },
                    { label: "📞 Contactar Asesor", next: "contacto" },
                    { label: "⬅️ Menú Principal", next: "inicio" }
                ]
            },
            lavanderia_secadoras: {
                message: "Te muestro nuestras Secadoras Industriales Pro-Serie II (capacidad de 20 a 205 lbs).",
                onEnter: () => {
                    hideAllPanels();
                    setActiveNav('navProductos');
                    changeBackground(FONDOS.lavanderia);
                    showPanel(lavanderiaSection);
                    showPanel(document.getElementById('secadorasList'));
                    scrollToTopSmooth();
                },
                options: [
                    { label: "Ver Lavadoras Industriales", next: "lavanderia_lavadoras" },
                    { label: "📞 Contactar Asesor", next: "contacto" },
                    { label: "⬅️ Menú Principal", next: "inicio" }
                ]
            },
            filtrado: {
                message: "En Sistemas de Filtrado de Agua ofrecemos soluciones para hogares y empresas. ¿Qué tipo de aplicación necesitas?",
                onEnter: navToFilterSection,
                options: [
                    { label: "Filtración Residencial", next: "filtrado_detalle" },
                    { label: "Sistemas Comerciales", next: "filtrado_detalle" },
                    { label: "⬅️ Menú Principal", next: "inicio" }
                ]
            },
            filtrado_detalle: {
                message: "En pantalla tienes tanto la Filtración Domiciliar Multietapa como los Sistemas Comerciales de protección contra sedimentos, cloro y sarro.",
                onEnter: navToFilterSection,
                options: [
                    { label: "📞 Consultar con un Técnico", next: "contacto" },
                    { label: "⬅️ Menú Principal", next: "inicio" }
                ]
            },
            proyectos: {
                message: "Estás en nuestra galería de proyectos reales en Nicaragua. Puedes tocar cualquier foto para ampliarla o elegir un proyecto específico:",
                onEnter: () => openProjectInAbout(null),
                options: [
                    { label: "Hospital Bautista", next: "proj_bautista" },
                    { label: "Universidad UAM", next: "proj_uam" },
                    { label: "Solar Residencial", next: "proj_res" },
                    { label: "⬅️ Menú Principal", next: "inicio" }
                ]
            },
            proj_bautista: {
                message: "Te ubico en el proyecto del Hospital Bautista de Managua (más de 1,200 paneles solares instalados).",
                onEnter: () => openProjectInAbout('proj2'),
                options: [
                    { label: "Ver Universidad UAM", next: "proj_uam" },
                    { label: "Ver Solar Residencial", next: "proj_res" },
                    { label: "⬅️ Menú Principal", next: "inicio" }
                ]
            },
            proj_uam: {
                message: "Te ubico en el proyecto de la Universidad Americana (UAM), cubriendo aprox. el 50% de su consumo eléctrico.",
                onEnter: () => openProjectInAbout('proj1'),
                options: [
                    { label: "Ver Hospital Bautista", next: "proj_bautista" },
                    { label: "Ver Solar Residencial", next: "proj_res" },
                    { label: "⬅️ Menú Principal", next: "inicio" }
                ]
            },
            proj_res: {
                message: "Te ubico en nuestros proyectos residenciales híbridos con baterías de litio en Bello Horizonte y Masachapa.",
                onEnter: () => openProjectInAbout('proj3'),
                options: [
                    { label: "Ver Todos los Proyectos", next: "proyectos" },
                    { label: "📞 Contactar Asesor", next: "contacto" },
                    { label: "⬅️ Menú Principal", next: "inicio" }
                ]
            },
            contacto: {
                message: "Aquí tienes nuestros canales directos en Managua (Edificio Plaza Centroamérica, Piso 4, Suite 404). También puedes escribirnos directo por WhatsApp al +505 8806 5790.",
                onEnter: navToContact,
                options: [
                    { label: "☀️ Explorar Energía Solar", next: "solar" },
                    { label: "🔥 Calentadores de Agua", next: "calentadores" },
                    { label: "🏗️ Ver Proyectos", next: "proyectos" },
                    { label: "⬅️ Volver a Inicio", next: "inicio" }
                ]
            }
        };

        function addBotMessage(text, sender = 'bot') {
            const msg = document.createElement('div');
            msg.className = `bot-msg ${sender === 'user' ? 'is-user' : 'is-bot'}`;
            msg.textContent = text;
            botMessages.appendChild(msg);
            botMessages.scrollTop = botMessages.scrollHeight;
        }

        function goToDialogNode(nodeKey, runAction = true) {
            const node = BOT_DIALOG_TREE[nodeKey] || BOT_DIALOG_TREE.inicio;
            if (runAction && typeof node.onEnter === 'function') {
                node.onEnter();
            }
            addBotMessage(node.message, 'bot');
            renderNodeOptions(node.options || []);
        }

        function renderNodeOptions(options) {
            botQuickActions.innerHTML = '';
            options.forEach(opt => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'bot-chip-btn';
                btn.textContent = opt.label;
                btn.addEventListener('click', () => {
                    addBotMessage(opt.label, 'user');
                    if (opt.next === 'inicio') {
                        navToHome();
                    }
                    goToDialogNode(opt.next, true);
                });
                botQuickActions.appendChild(btn);
            });
        }

        function normalizeText(str) {
            return str
                .toLowerCase()
                .normalize('NFD')
                .replace(/[\u0300-\u036f]/g, '');
        }

        function handleUserText(rawText) {
            const cleanQuery = normalizeText(rawText);

            const matchedEntry = BOT_KNOWLEDGE_BASE.find(item =>
                item.keywords.some(kw => cleanQuery.includes(normalizeText(kw)))
            );

            if (matchedEntry) {
                if (matchedEntry.goTo && BOT_DIALOG_TREE[matchedEntry.goTo]) {
                    const targetNode = BOT_DIALOG_TREE[matchedEntry.goTo];
                    if (matchedEntry.goTo === 'inicio') {
                        navToHome();
                    } else if (typeof targetNode.onEnter === 'function') {
                        targetNode.onEnter();
                    }
                    addBotMessage(matchedEntry.reply, 'bot');
                    renderNodeOptions(targetNode.options || []);
                } else {
                    addBotMessage(matchedEntry.reply, 'bot');
                }
                return;
            }

            addBotMessage(
                "No estoy seguro de haber entendido esa consulta, pero puedes elegir una de nuestras categorías abajo o escribir palabras como: paneles, baterías, inversores, Rinnai, lavadoras, filtros, proyectos o contacto.",
                'bot'
            );
            renderNodeOptions(BOT_DIALOG_TREE.inicio.options);
        }

        if (botMinBtn && botToggleBtn) {
            botMinBtn.addEventListener('click', () => {
                botWindow.classList.add('is-hidden');
                botToggleBtn.classList.remove('is-hidden');
            });

            botToggleBtn.addEventListener('click', () => {
                botToggleBtn.classList.add('is-hidden');
                botWindow.classList.remove('is-hidden');
            });
        }

        if (botForm && botInput) {
            botForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const text = botInput.value.trim();
                if (!text) return;
                addBotMessage(text, 'user');
                botInput.value = '';
                handleUserText(text);
            });
        }

        // =================================================================
        // SECUENCIA DE ENTRADA: SOBRECARGA DEL LOGO -> HAZ DE LUZ -> ASISTENTE
        // =================================================================
        function launchEnergyFromLogoToAssistant() {
            const logoEl = document.querySelector('.cuman-logo-svg');
            const orbEl = document.getElementById('energyOrb');
            const ringEl = document.getElementById('energyImpactRing');
            const overloadRingEl = document.getElementById('energyOverloadRing');
            const beamOuter = document.getElementById('energyBeamOuter');
            const beamCore = document.getElementById('energyBeamCore');

            const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            if (!logoEl || !orbEl || !ringEl || prefersReduced) {
                goToDialogNode('inicio', false);
                return;
            }

            botWindow.classList.add('bot-awaiting-energy');

            const logoRect = logoEl.getBoundingClientRect();
            const startX = logoRect.left + logoRect.width / 2;
            const startY = logoRect.top + logoRect.height / 2;

            const endX = window.innerWidth - 115;
            const endY = window.innerHeight - 105;

            const deltaX = endX - startX;
            const deltaY = endY - startY;
            const angleDeg = Math.atan2(deltaY, deltaX) * (180 / Math.PI);
            orbEl.style.setProperty('--beam-angle', `${angleDeg}deg`);

            // 1. Fase de sobrecarga en el logotipo (620ms)
            logoEl.classList.add('is-overloading');

            if (overloadRingEl) {
                overloadRingEl.style.left = `${startX}px`;
                overloadRingEl.style.top = `${startY}px`;
                overloadRingEl.classList.remove('is-charging');
                void overloadRingEl.offsetWidth;
                overloadRingEl.classList.add('is-charging');
            }

            setTimeout(() => {
                logoEl.classList.remove('is-overloading');

                // 2. Proyectar haz de luz desde el logo hacia el asistente
                const beamDuration = 820;
                const beamStartTime = performance.now();

                if (beamOuter && beamCore) {
                    beamOuter.setAttribute('x1', startX);
                    beamOuter.setAttribute('y1', startY);
                    beamCore.setAttribute('x1', startX);
                    beamCore.setAttribute('y1', startY);
                    beamOuter.style.opacity = '0.92';
                    beamCore.style.opacity = '1';
                }

                function animateBeam(now) {
                    const elapsed = now - beamStartTime;
                    const rawProgress = Math.min(elapsed / beamDuration, 1);
                    const eased = 1 - Math.pow(1 - rawProgress, 2.4);

                    const currentX = startX + deltaX * eased;
                    const currentY = startY + deltaY * eased;

                    if (beamOuter && beamCore) {
                        beamOuter.setAttribute('x2', currentX);
                        beamOuter.setAttribute('y2', currentY);
                        beamCore.setAttribute('x2', currentX);
                        beamCore.setAttribute('y2', currentY);

                        const fadeStart = 0.65;
                        const fadeFactor = rawProgress > fadeStart
                            ? Math.max(0, 1 - (rawProgress - fadeStart) / (1 - fadeStart))
                            : 1;
                        beamOuter.style.opacity = String(0.92 * fadeFactor);
                        beamCore.style.opacity = String(fadeFactor);
                    }

                    if (rawProgress < 1) {
                        requestAnimationFrame(animateBeam);
                    } else if (beamOuter && beamCore) {
                        beamOuter.style.opacity = '0';
                        beamCore.style.opacity = '0';
                    }
                }

                requestAnimationFrame(animateBeam);

                // 3. Orbe viajero por la misma trayectoria
                const midX = startX + deltaX * 0.52;
                const midY = startY + deltaY * 0.42;

                const travelAnim = orbEl.animate(
                    [
                        {
                            transform: `translate(${startX - 11}px, ${startY - 11}px) scale(1.4)`,
                            opacity: 1
                        },
                        {
                            transform: `translate(${midX - 11}px, ${midY - 11}px) scale(1.25)`,
                            opacity: 1,
                            offset: 0.55
                        },
                        {
                            transform: `translate(${endX - 11}px, ${endY - 11}px) scale(0.85)`,
                            opacity: 0.95
                        }
                    ],
                    {
                        duration: beamDuration,
                        easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
                        fill: 'forwards'
                    }
                );

                // 4. Impacto y encendido del asistente
                travelAnim.onfinish = () => {
                    orbEl.style.opacity = '0';

                    ringEl.style.left = `${endX}px`;
                    ringEl.style.top = `${endY}px`;
                    ringEl.classList.remove('is-bursting');
                    void ringEl.offsetWidth;
                    ringEl.classList.add('is-bursting');

                    botWindow.classList.remove('bot-awaiting-energy');
                    botWindow.classList.add('bot-energized-enter');
                    goToDialogNode('inicio', false);
                };
            }, 620);
        }

        launchEnergyFromLogoToAssistant();
    }

    // Inicialización al cargar la página
    function initApp() {
        initHeroSlider();
        initCategoryExpandingSliders();
        initGuideBot();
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