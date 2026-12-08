// GSAP Animations for Fazal Engineering — Blueprint Editorial

gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', function () {
    if (typeof gsap === 'undefined') return;

    // ---------- Hero intro ----------
    const tl = gsap.timeline({ delay: 1.7 });

    tl.from('.hero-topbar', { y: 16, opacity: 0, duration: 0.7, ease: 'power3.out' })
        .from('.hero-copy .eyebrow', { y: 20, opacity: 0, duration: 0.6, ease: 'power3.out' }, '-=0.4')
        .from('.hero-title .line', { y: 60, opacity: 0, duration: 1, stagger: 0.12, ease: 'power4.out' }, '-=0.35')
        .from('.hero-description', { y: 24, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.5')
        .from('.hero-actions .btn', { y: 24, opacity: 0, duration: 0.6, stagger: 0.12, ease: 'power3.out' }, '-=0.45')
        .from('.hero-figure', { y: 40, opacity: 0, duration: 0.9, ease: 'power3.out' }, '-=0.7')
        .from('.hero-sticker', { scale: 0, rotate: -40, opacity: 0, duration: 0.6, ease: 'back.out(2)' }, '-=0.3')
        .from('.hero-foot', { opacity: 0, duration: 0.6 }, '-=0.3');

    // Hero figure parallax
    gsap.to('.hero-figure-img img', {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
    });

    // ---------- Section heads ----------
    gsap.utils.toArray('.section-head').forEach(head => {
        gsap.from(head.children, {
            y: 40, opacity: 0, duration: 0.9, stagger: 0.15, ease: 'power3.out',
            scrollTrigger: { trigger: head, start: 'top 82%', toggleActions: 'play none none reverse' }
        });
    });

    // ---------- Service rows ----------
    ScrollTrigger.batch('.service-row', {
        start: 'top 88%',
        onEnter: batch => gsap.fromTo(batch,
            { y: 34, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: 'power3.out', overwrite: true })
    });

    // ---------- Stats ----------
    gsap.from('.stat-item', {
        y: 40, opacity: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: '.stats', start: 'top 85%', toggleActions: 'play none none reverse' }
    });

    // ---------- Projects ----------
    ScrollTrigger.batch('.project-card', {
        start: 'top 88%',
        onEnter: batch => gsap.fromTo(batch,
            { y: 60, opacity: 0, scale: 0.97 },
            { y: 0, opacity: 1, scale: 1, duration: 0.9, stagger: 0.12, ease: 'power3.out', overwrite: true })
    });

    gsap.from('.projects-cta', {
        y: 30, opacity: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '.projects-cta', start: 'top 92%' }
    });

    // ---------- About ----------
    gsap.from('.about-image', {
        x: -60, opacity: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: '.about', start: 'top 72%', toggleActions: 'play none none reverse' }
    });
    gsap.from('.about-content > *', {
        y: 40, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: '.about', start: 'top 70%', toggleActions: 'play none none reverse' }
    });
    gsap.from('.about-feature', {
        y: 24, opacity: 0, duration: 0.6, stagger: 0.08, ease: 'power3.out',
        scrollTrigger: { trigger: '.about-features', start: 'top 85%' }
    });

    // ---------- CTA ----------
    gsap.from('.cta-copy > *', {
        y: 40, opacity: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: '.cta-section', start: 'top 78%', toggleActions: 'play none none reverse' }
    });
    gsap.from('.contact-row', {
        x: 40, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: '.cta-contact', start: 'top 85%' }
    });

    // ---------- Footer ----------
    gsap.from('.footer-top > *', {
        y: 30, opacity: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: '.footer', start: 'top 88%' }
    });
});
