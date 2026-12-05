/* ========================================================================= */
/* 1. RESET GENERAL Y CONFIGURACIÓN DEL FONDO BASE                           */
/* ========================================================================= */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

html {
    scroll-behavior: smooth;
}

body.site-body {
    background-image: url('../img/brand/inicio.jpg');
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    background-attachment: fixed;
    background-color: #070d18;
    color: #ffffff;
    min-height: 100vh;
    transition: background-image 0.65s ease-in-out;
    overflow-x: hidden;
}

.is-hidden {
    display: none !important;
}

/* Transición elegante al cambiar de vista */
.view-panel:not(.is-hidden),
.subview-panel:not(.is-hidden) {
    animation: panelEnter 0.42s cubic-bezier(0.22, 1, 0.36, 1) both;
}

@keyframes panelEnter {
    from {
        opacity: 0;
        transform: translateY(14px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

*:focus-visible {
    outline: 2px solid #00e699;
    outline-offset: 3px;
}

/* ========================================================================= */
/* 2. CABECERA: LOGO SVG ANIMADO PEGADO A LA IZQUIERDA Y CARGA DE ENERGÍA    */
/* ========================================================================= */
.site-header {
    width: 100%;
    padding: 12px 24px 12px 12px;
    background: rgba(8, 14, 26, 0.92);
    border-bottom: 1px solid rgba(0, 230, 153, 0.28);
    position: sticky;
    top: 0;
    z-index: 1000;
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
}

.header-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    margin: 0;
    flex-wrap: wrap;
    gap: 15px;
}

.brand-container {
    display: flex;
    align-items: center;
    padding-left: 4px;
}

.logo-area {
    display: flex;
    align-items: center;
    gap: 14px;
}

.cuman-logo-svg {
    height: 72px;
    width: 72px;
    flex-shrink: 0;
    animation: logoEnergyBreath 3.2s ease-in-out infinite alternate;
}

.cuman-ring-lime {
    transform-origin: 48px 48px;
    animation: cumanRingPulse 3.2s ease-in-out infinite alternate;
}

.cuman-ring-blue {
    opacity: 0.92;
    transition: opacity 0.3s ease;
}

.cuman-bar-top,
.cuman-bar-bottom {
    transform-origin: 45px 48px;
    animation: cumanBarsCharge 2.4s ease-in-out infinite;
}

.cuman-bar-bottom {
    animation-delay: 0.35s;
}

.logo-area:hover .cuman-ring-blue {
    opacity: 1;
}

@keyframes logoEnergyBreath {
    0% {
        opacity: 0.8;
        transform: scale(0.98);
        filter: drop-shadow(0 0 4px rgba(132, 230, 21, 0.25));
    }
    100% {
        opacity: 1;
        transform: scale(1.03);
        filter: drop-shadow(0 0 16px rgba(0, 230, 153, 0.85));
    }
}

@keyframes cumanRingPulse {
    0% { filter: brightness(0.92); }
    100% { filter: brightness(1.22); }
}

@keyframes cumanBarsCharge {
    0%, 100% {
        transform: scaleX(1);
        filter: brightness(0.95);
    }
    50% {
        transform: scaleX(1.06);
        filter: brightness(1.3);
    }
}

.fluid-text {
    font-size: clamp(1.85rem, 3.2vw, 2.75rem);
    font-weight: 900;
    letter-spacing: 2.5px;
    display: inline-flex;
    align-items: center;
    gap: 10px;
    animation: textBrightnessCycle 3.2s ease-in-out infinite alternate;
}

@keyframes textBrightnessCycle {
    0% { filter: brightness(0.82) drop-shadow(0 0 2px rgba(0, 230, 153, 0.15)); }
    55% { filter: brightness(1.12) drop-shadow(0 0 10px rgba(0, 230, 153, 0.55)); }
    100% { filter: brightness(1.42) drop-shadow(0 0 20px rgba(0, 230, 153, 0.95)); }
}

.text-white-fluid, .text-green-fluid {
    background-size: 260% auto;
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    animation: innerEnergyPulse 2.4s cubic-bezier(0.4, 0, 0.2, 1) infinite;
}

.text-white-fluid {
    background-image: linear-gradient(115deg, #64748b 0%, #cbd5e1 22%, #ffffff 46%, #e2f8f0 50%, #ffffff 54%, #94a3b8 78%, #64748b 100%);
}

.text-green-fluid {
    background-image: linear-gradient(115deg, #005c3d 0%, #00a86b 22%, #00ffaa 46%, #b5ffe6 50%, #00e699 54%, #008f5d 78%, #005c3d 100%);
}

@keyframes innerEnergyPulse {
    0% { background-position: 210% center; }
    100% { background-position: -50% center; }
}

@media (max-width: 768px) {
    .cuman-logo-svg { height: 50px; width: 50px; }
    .fluid-text { font-size: clamp(1.45rem, 5.2vw, 1.9rem); letter-spacing: 1.5px; }
    .site-header { padding: 10px 14px; }
}

.main-nav ul {
    display: flex;
    list-style: none;
    gap: 10px;
    flex-wrap: wrap;
}

.main-nav a {
    color: #e2e8f0;
    text-decoration: none;
    font-weight: 600;
    font-size: 0.98rem;
    transition: all 0.3s ease;
    padding: 8px 14px;
    border-radius: 6px;
    border: 1px solid transparent;
}

.main-nav a:hover,
.main-nav a.is-active {
    color: #00e699;
    background: rgba(0, 230, 153, 0.14);
    border-color: rgba(0, 230, 153, 0.32);
    box-shadow: 0 0 12px rgba(0, 230, 153, 0.22);
}

/* ========================================================================= */
/* 3. ESLOGAN Y SLIDER PANORÁMICO SUPERIOR                                   */
/* ========================================================================= */
.hero-slogan-section {
    text-align: center;
    padding: 16px 15px 10px 15px;
}

.slogan-hero {
    font-size: clamp(1.1rem, 2.5vw, 1.45rem);
    font-weight: 800;
    letter-spacing: 2px;
    display: inline-block;
    background: linear-gradient(90deg, #00e699, #00d2ff, #00e699, #0066ff);
    background-size: 300% 100%;
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    animation: sloganShift 4s ease-in-out infinite alternate;
}

@keyframes sloganShift {
    0% { background-position: 0% 50%; }
    100% { background-position: 100% 50%; }
}

.hero-slider-container {
    position: relative;
    width: 100%;
    margin: 0 auto 20px auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    background: transparent !important;
}

.slider-wrapper {
    position: relative;
    width: 100%;
    max-width: 100vw;
    height: clamp(320px, 50vh, 550px);
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    -webkit-mask-image: linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%),
                        linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%);
    -webkit-mask-composite: source-in;
    mask-image: linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%),
                linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%);
    mask-composite: intersect;
}

.slide-item {
    position: absolute;
    inset: 0;
    opacity: 0;
    visibility: hidden;
    transform: scale(1.05);
    filter: blur(8px);
    transition: opacity 1.1s ease, transform 1.2s ease, filter 1.1s ease;
    z-index: 1;
    display: flex;
    align-items: center;
    justify-content: center;
}

.slide-item.active {
    opacity: 1;
    visibility: visible;
    transform: scale(1);
    filter: blur(0);
    z-index: 2;
}

.slide-bg { width: 100%; height: 100%; object-fit: cover; object-position: center; }

.slide-multi-group { display: flex; align-items: center; justify-content: center; width: 90%; height: 90%; }
.slide-multi-group img { max-width: 90%; max-height: 85%; object-fit: contain; }

.slide-logos-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; width: 85%; max-width: 800px; }
.logo-cell {
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(10, 22, 40, 0.72);
    border: 1px solid rgba(0, 230, 153, 0.22);
    border-radius: 15px;
    padding: 12px;
    backdrop-filter: blur(6px);
    transition: transform 0.3s ease, border-color 0.3s ease;
}
.logo-cell:hover { transform: translateY(-3px); border-color: rgba(0, 230, 153, 0.6); }
.logo-cell img { max-width: 80%; max-height: 70px; object-fit: contain; }

.slide-caption {
    position: relative;
    width: 90%;
    max-width: 900px;
    background: radial-gradient(ellipse at center, rgba(7, 15, 28, 0.82) 0%, rgba(7, 15, 28, 0) 80%);
    padding: 12px 20px;
    text-align: center;
    margin-top: -15px;
    z-index: 5;
}
.slide-caption h2 { font-size: clamp(1.1rem, 2.2vw, 1.5rem); color: #00e699; margin-bottom: 4px; }
.slide-caption p { color: #f8fafc; font-size: clamp(0.9rem, 1.8vw, 1.05rem); }

.hero-nav-btn {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: rgba(7, 13, 24, 0.72);
    border: 1.5px solid rgba(0, 230, 153, 0.65);
    color: #00e699;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.15rem;
    z-index: 15;
    transition: all 0.3s ease;
}
.hero-nav-btn:hover { background: #00e699; color: #070d18; box-shadow: 0 0 15px rgba(0, 230, 153, 0.6); }
.hero-nav-btn.prev { left: 18px; }
.hero-nav-btn.next { right: 18px; }

.slider-dots { display: flex; justify-content: center; gap: 8px; margin-top: 6px; z-index: 5; }
.slider-dots .dot { width: 8px; height: 8px; border-radius: 50%; background: rgba(255, 255, 255, 0.35); cursor: pointer; transition: all 0.3s ease; }
.slider-dots .dot.active { background: #00e699; width: 22px; border-radius: 4px; }

/* ========================================================================= */
/* 4. PROYECTOS DESTACADOS POR CATEGORÍA                                      */
/* ========================================================================= */
.home-projects-wrapper {
    width: 100%;
    max-width: 1400px;
    margin: 40px auto 0 auto;
    padding: 25px 0 0 0;
}

.section-divider-header { text-align: center; margin-bottom: 35px; padding: 0 20px; }
.section-divider-header h3 { font-size: clamp(1.5rem, 2.8vw, 2.1rem); color: #ffffff; margin-bottom: 8px; letter-spacing: 0.5px; }
.section-divider-header p { color: #cbd5e1; font-size: clamp(0.92rem, 1.8vw, 1.05rem); }

.project-category-section { margin-bottom: 55px; position: relative; }

.category-header-bar { display: flex; align-items: center; gap: 14px; margin-bottom: 14px; padding: 0 4%; }
.cat-indicator { width: 6px; height: 28px; border-radius: 4px; background: linear-gradient(180deg, #00e699, #00d2ff); box-shadow: 0 0 12px rgba(0, 230, 153, 0.7); }
.category-header-bar h4 { font-size: clamp(1.3rem, 2.3vw, 1.7rem); color: #ffffff; font-weight: 800; letter-spacing: 0.8px; white-space: nowrap; }
.cat-header-line { flex-grow: 1; height: 1px; background: linear-gradient(90deg, rgba(0, 230, 153, 0.45), transparent); }

.expanding-cat-stage {
    position: relative;
    width: 100%;
    height: 440px;
    overflow: hidden;
    background: transparent;
    -webkit-mask-image: linear-gradient(to bottom, transparent 0%, black 7%, black 93%, transparent 100%),
                        linear-gradient(to right, transparent 0%, black 3%, black 97%, transparent 100%);
    -webkit-mask-composite: source-in;
    mask-image: linear-gradient(to bottom, transparent 0%, black 7%, black 93%, transparent 100%),
                linear-gradient(to right, transparent 0%, black 3%, black 97%, transparent 100%);
    mask-composite: intersect;
    perspective: 1100px;
}

.expanding-cat-track { position: relative; width: 100%; height: 100%; transform-style: preserve-3d; }

.cat-exp-card {
    position: absolute;
    top: 50%;
    width: 225px;
    height: 285px;
    border-radius: 18px;
    background-size: cover;
    background-position: center;
    box-shadow: 0 22px 45px rgba(0, 0, 0, 0.8);
    border: 1px solid rgba(0, 230, 153, 0.35);
    transition: all 0.8s cubic-bezier(0.22, 1, 0.36, 1);
    overflow: hidden;
    cursor: pointer;
    z-index: 5;
}

.cat-exp-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(100deg, rgba(5, 11, 20, 0.94) 0%, rgba(5, 11, 20, 0.62) 48%, rgba(5, 11, 20, 0.12) 100%);
    transition: opacity 0.7s ease;
}

.cat-exp-card:nth-child(1) {
    top: 0;
    left: 0;
    transform: translateY(0) scale(1.01);
    width: 100%;
    height: 100%;
    border-radius: 0;
    border: none;
    box-shadow: none;
    cursor: default;
    z-index: 1;
}

.cat-exp-card:nth-child(2) { left: 64%; transform: translateY(-50%) scale(0.96) rotateY(-6deg); opacity: 0.95; }
.cat-exp-card:nth-child(2):hover { transform: translateY(-53%) scale(1) rotateY(0deg); border-color: #00e699; }
.cat-exp-card:nth-child(3) { left: calc(64% + 245px); transform: translateY(-50%) scale(0.88) rotateY(-10deg); opacity: 0.8; }
.cat-exp-card:nth-child(n+4) { left: calc(64% + 490px); transform: translateY(-50%) scale(0.8); opacity: 0; }

.cat-exp-content { position: absolute; bottom: 18px; left: 16px; right: 16px; z-index: 3; }

.cat-exp-card:not(:nth-child(1)) .cat-exp-content p,
.cat-exp-card:not(:nth-child(1)) .btn-ver-proyecto { display: none; }

.cat-exp-card:not(:nth-child(1)) .cat-exp-tag { font-size: 0.72rem; color: #00e699; font-weight: 700; display: block; margin-bottom: 4px; }
.cat-exp-card:not(:nth-child(1)) .cat-exp-content h5 { font-size: 1.02rem; color: #ffffff; font-weight: 800; line-height: 1.25; }

.cat-exp-card:nth-child(1) .cat-exp-content { top: 50%; bottom: auto; left: 5%; right: auto; width: 52%; transform: translateY(-50%); }
.cat-exp-card:nth-child(1) .cat-exp-tag { display: inline-block; font-size: 0.82rem; text-transform: uppercase; letter-spacing: 1.8px; color: #00e699; font-weight: 800; margin-bottom: 8px; animation: revealSlideUp 0.55s ease forwards; }
.cat-exp-card:nth-child(1) .cat-exp-content h5 { font-size: clamp(1.45rem, 2.8vw, 2.25rem); font-weight: 900; color: #ffffff; margin-bottom: 12px; line-height: 1.15; animation: revealSlideUp 0.7s ease forwards; }
.cat-exp-card:nth-child(1) .cat-exp-content p { font-size: clamp(0.95rem, 1.35vw, 1.08rem); color: #e2e8f0; line-height: 1.55; margin-bottom: 20px; animation: revealSlideUp 0.85s ease forwards; }
.cat-exp-card:nth-child(1) .btn-ver-proyecto { animation: revealSlideUp 1s ease forwards; }

@keyframes revealSlideUp {
    from { opacity: 0; transform: translateY(18px); filter: blur(4px); }
    to { opacity: 1; transform: translateY(0); filter: blur(0); }
}

.btn-ver-proyecto {
    padding: 11px 22px;
    background: linear-gradient(90deg, #00e699, #00a86b);
    color: #070d18;
    border: none;
    border-radius: 30px;
    font-weight: 800;
    font-size: 0.9rem;
    cursor: pointer;
    box-shadow: 0 6px 20px rgba(0, 230, 153, 0.35);
    transition: transform 0.25s ease, filter 0.25s ease, box-shadow 0.25s ease;
}
.btn-ver-proyecto:hover { transform: translateY(-2px) scale(1.04); filter: brightness(1.08); box-shadow: 0 10px 24px rgba(0, 230, 153, 0.45); }

.cat-exp-arrow {
    position: absolute;
    bottom: 22px;
    width: 42px;
    height: 42px;
    border-radius: 50%;
    background: rgba(8, 14, 26, 0.72);
    border: 1.5px solid rgba(0, 230, 153, 0.65);
    color: #00e699;
    font-size: 1.05rem;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 20;
    backdrop-filter: blur(6px);
    transition: all 0.3s ease;
}
.cat-exp-arrow:hover { background: #00e699; color: #070d18; box-shadow: 0 0 15px rgba(0, 230, 153, 0.6); }
.cat-exp-arrow.prev { left: 5%; }
.cat-exp-arrow.next { left: calc(5% + 52px); }

@media (max-width: 850px) {
    .expanding-cat-stage { height: 490px; }
    .cat-exp-card:nth-child(1) .cat-exp-content { top: 8%; left: 5%; right: 5%; width: 90%; transform: translateY(0); }
    .cat-exp-card:not(:nth-child(1)) { top: auto; bottom: 72px; transform: translateY(0) scale(1); width: 140px; height: 115px; }
    .cat-exp-card:nth-child(2) { left: 5%; }
    .cat-exp-card:nth-child(3) { left: calc(5% + 152px); }
    .cat-exp-arrow { bottom: 18px; }
}

/* ========================================================================= */
/* 5. CATÁLOGO DE PRODUCTOS Y TARJETAS                                       */
/* ========================================================================= */
.products-section { max-width: 1300px; margin: 20px auto 50px auto; padding: 0 15px; }

.subsection-title,
.category-subtitle {
    font-size: clamp(1.25rem, 2.2vw, 1.6rem);
    color: #ffffff;
    margin-bottom: 14px;
}

.catalog-grid, .brands-grid, .type-selector-grid, .models-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 20px;
    margin-top: 20px;
}

.product-item-card, .brand-card, .type-card, .model-card {
    background: rgba(10, 20, 35, 0.86);
    border: 1px solid rgba(0, 230, 153, 0.22);
    border-radius: 12px;
    padding: 20px;
