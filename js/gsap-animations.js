// GSAP Animations for Fazal Engineering — Neubrutalist

gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', function () {
    if (typeof gsap === 'undefined') return;

    // ---------- Hero intro ----------
    const tl = gsap.timeline({ delay: 1.7 });

    tl.from('.hero-topbar', { y: 16, opacity: 0, duration: 0.6, ease: 'power3.out' })
        .from('.hero-copy .tag', { y: 18, opacity: 0, duration: 0.5, ease: 'power3.out' }, '-=0.35')
        .from('.hero-title .line', { y: 60, opacity: 0, duration: 0.9, stagger: 0.1, ease: 'power4.out' }, '-=0.3')
        .from('.hero-description', { y: 22, opacity: 0, duration: 0.7, ease: 'power3.out' }, '-=0.45')
        .from('.hero-actions .btn', { y: 22, opacity: 0, duration: 0.55, stagger: 0.1, ease: 'power3.out' }, '-=0.4')
        .from('.hero-mini', { y: 20, opacity: 0, duration: 0.6, ease: 'power3.out' }, '-=0.4')
        .from('.hero-frame', { y: 40, opacity: 0, duration: 0.85, ease: 'power3.out' }, '-=0.7')
        .from('.hero-badge', { scale: 0, rotate: -30, opacity: 0, duration: 0.5, ease: 'back.out(2)' }, '-=0.3')
        .from('.hero-corner', { opacity: 0, duration: 0.4 }, '-=0.2');

    // Hero image parallax
    gsap.to('.hero-frame-img img', {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
    });

    // ---------- Section heads ----------
    gsap.utils.toArray('.section-head').forEach(head => {
        gsap.from(head.children, {
            y: 40, opacity: 0, duration: 0.85, stagger: 0.14, ease: 'power3.out',
            scrollTrigger: { trigger: head, start: 'top 82%', toggleActions: 'play none none reverse' }
        });
    });

    // ---------- Service cards ----------
    ScrollTrigger.batch('.service-card', {
        start: 'top 88%',
        onEnter: batch => gsap.fromTo(batch,
            { y: 36, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, stagger: 0.09, ease: 'power3.out', overwrite: true })
    });

    // ---------- Stats ----------
    gsap.from('.stat-item', {
        y: 36, opacity: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: '.stats', start: 'top 85%', toggleActions: 'play none none reverse' }
    });

    // ---------- Projects ----------
    ScrollTrigger.batch('.project-card', {
        start: 'top 88%',
        onEnter: batch => gsap.fromTo(batch,
            { y: 50, opacity: 0, scale: 0.97 },
            { y: 0, opacity: 1, scale: 1, duration: 0.85, stagger: 0.1, ease: 'power3.out', overwrite: true })
    });

    gsap.from('.projects-cta', {
        y: 26, opacity: 0, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: '.projects-cta', start: 'top 92%' }
    });

    // ---------- About ----------
    gsap.from('.about-image', {
        x: -55, opacity: 0, duration: 0.95, ease: 'power3.out',
        scrollTrigger: { trigger: '.about', start: 'top 72%', toggleActions: 'play none none reverse' }
    });
    gsap.from('.about-content > *', {
        y: 36, opacity: 0, duration: 0.75, stagger: 0.09, ease: 'power3.out',
        scrollTrigger: { trigger: '.about', start: 'top 70%', toggleActions: 'play none none reverse' }
    });
    gsap.from('.about-feature', {
        y: 22, opacity: 0, duration: 0.55, stagger: 0.07, ease: 'power3.out',
        scrollTrigger: { trigger: '.about-features', start: 'top 85%' }
    });

    // ---------- CTA ----------
    gsap.from('.cta-copy > *', {
        y: 38, opacity: 0, duration: 0.75, stagger: 0.11, ease: 'power3.out',
        scrollTrigger: { trigger: '.cta-section', start: 'top 78%', toggleActions: 'play none none reverse' }
    });
    gsap.from('.contact-row', {
        x: 36, opacity: 0, duration: 0.55, stagger: 0.09, ease: 'power3.out',
        scrollTrigger: { trigger: '.cta-contact', start: 'top 85%' }
    });

    // ---------- Footer ----------
    gsap.from('.footer-top > *', {
        y: 28, opacity: 0, duration: 0.65, stagger: 0.09, ease: 'power3.out',
        scrollTrigger: { trigger: '.footer', start: 'top 88%' }
    });
});
