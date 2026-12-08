// Fazal Engineering — CAD workstation interactions

document.addEventListener('DOMContentLoaded', function () {

    /* ---------- Preloader ---------- */
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        const hide = () => preloader.classList.add('hidden');
        if (document.readyState === 'complete') setTimeout(hide, 400);
        else window.addEventListener('load', () => setTimeout(hide, 500));
        setTimeout(hide, 2200);
    }

    /* ---------- Mobile nav ---------- */
    const navToggle = document.getElementById('navToggle');
    const topnav = document.getElementById('topnav');
    if (navToggle && topnav) {
        navToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const open = topnav.classList.toggle('open');
            navToggle.classList.toggle('active', open);
            navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
        topnav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
            topnav.classList.remove('open');
            navToggle.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
        }));
        document.addEventListener('click', (e) => {
            if (!topnav.contains(e.target) && !navToggle.contains(e.target)) {
                topnav.classList.remove('open');
                navToggle.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    /* ---------- Smooth anchors ---------- */
    const goTo = (id) => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        const id = a.getAttribute('href').slice(1);
        if (!id) return;
        a.addEventListener('click', (e) => {
            const el = document.getElementById(id);
            if (el) { e.preventDefault(); goTo(id); }
        });
    });
    document.querySelectorAll('[data-go]').forEach(btn => {
        btn.addEventListener('click', () => goTo(btn.dataset.go));
    });

    /* ---------- Scroll spy (nav + tools) ---------- */
    const sections = ['home', 'services', 'work', 'about', 'contact']
        .map(id => document.getElementById(id)).filter(Boolean);
    const navLinks = document.querySelectorAll('.topnav-link');
    const tools = document.querySelectorAll('.toolrail a.tool, .toolrail .tool[data-go]');

    const setActive = (id) => {
        navLinks.forEach(l => l.classList.toggle('active', l.dataset.spy === id));
        const order = ['home', 'services', 'work', 'about', 'contact'];
        const idx = order.indexOf(id);
        document.querySelectorAll('.toolrail a.tool').forEach((t, i) => {
            t.classList.toggle('active', i === idx);
        });
    };
    const onScrollSpy = () => {
        const y = window.scrollY + 120;
        let current = 'home';
        sections.forEach(s => { if (s.offsetTop <= y) current = s.id; });
        setActive(current);
    };
    window.addEventListener('scroll', onScrollSpy, { passive: true });
    onScrollSpy();

    /* ---------- Back to top ---------- */
    const toTop = document.getElementById('toTop');
    if (toTop) {
        window.addEventListener('scroll', () => {
            toTop.classList.toggle('visible', window.scrollY > 500);
        }, { passive: true });
        toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }

    /* ---------- Crosshair + coordinates ---------- */
    const crosshair = document.getElementById('crosshair');
    const coord = document.getElementById('statusCoord');
    const canHover = window.matchMedia('(hover: hover)').matches;
    if (crosshair && canHover) {
        window.addEventListener('mousemove', (e) => {
            crosshair.classList.add('active');
            crosshair.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
            if (coord) {
                const px = Math.round(e.clientX * 1.6).toString().padStart(4, '0');
                const py = Math.round((e.clientY + window.scrollY) * 1.6).toString().padStart(4, '0');
                coord.textContent = `X: ${px} · Y: ${py}`;
            }
        }, { passive: true });
        document.addEventListener('mouseleave', () => crosshair.classList.remove('active'));
    }

    /* ---------- Services schedule preview ---------- */
    const rows = document.querySelectorAll('.sched-row');
    const pImg = document.getElementById('previewImg');
    const pTag = document.getElementById('previewTag');
    const pTitle = document.getElementById('previewTitle');
    const pNote = document.getElementById('previewNote');
    const fallback = 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=900&q=80';

    const updatePreview = (row) => {
        if (!pImg) return;
        rows.forEach(r => r.classList.remove('is-active'));
        row.classList.add('is-active');
        const mark = row.querySelector('.mark') ? row.querySelector('.mark').textContent : '';
        pTag.textContent = `DETAIL / ${mark}`;
        pTitle.textContent = row.dataset.title || '';
        pNote.innerHTML = row.dataset.note || '';
        pImg.onerror = () => { pImg.onerror = null; pImg.src = fallback; };
        pImg.src = row.dataset.img;
    };
    rows.forEach(row => {
        row.addEventListener('mouseenter', () => updatePreview(row));
        row.addEventListener('focus', () => updatePreview(row));
        row.addEventListener('click', () => updatePreview(row));
    });

    /* ---------- Project filters ---------- */
    const filters = document.querySelectorAll('.filter');
    const cards = document.querySelectorAll('.dwg');
    filters.forEach(btn => {
        btn.addEventListener('click', () => {
            filters.forEach(f => f.classList.remove('is-active'));
            btn.classList.add('is-active');
            const f = btn.dataset.filter;
            cards.forEach(card => {
                const show = f === 'all' || card.dataset.cat === f;
                card.classList.toggle('is-hidden', !show);
            });
            if (window.ScrollTrigger) ScrollTrigger.refresh();
        });
    });

    /* ---------- GSAP motion ---------- */
    if (typeof gsap === 'undefined') return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

    const tl = gsap.timeline({ delay: 1.4 });
    tl.from('.topbar', { y: -30, opacity: 0, duration: 0.5, ease: 'power2.out' })
        .from('.sheet-hero', { y: 24, opacity: 0, duration: 0.6, ease: 'power2.out' }, '-=0.2')
        .from('.hero-sheet .kicker, .hero-title', { y: 18, opacity: 0, duration: 0.6, ease: 'power2.out' }, '-=0.2')
        .from('.hero-desc, .hero-cmds, .hero-meta', { y: 16, opacity: 0, duration: 0.5, stagger: 0.1, ease: 'power2.out' }, '-=0.3')
        .from('.titleblock', { opacity: 0, duration: 0.4 }, '-=0.2');

    /* SVG line-draw */
    const svg = document.querySelector('.frame-svg');
    if (svg) {
        const shapes = svg.querySelectorAll('line, path, circle, rect');
        shapes.forEach(sh => {
            sh.setAttribute('pathLength', '1');
            sh.style.strokeDasharray = '1';
            sh.style.strokeDashoffset = '1';
        });
        gsap.to(shapes, {
            strokeDashoffset: 0,
            duration: 1.4,
            stagger: 0.012,
            ease: 'power2.inOut',
            delay: 1.5
        });
        gsap.from(svg.querySelectorAll('text'), {
            opacity: 0, duration: 0.6, stagger: 0.05, delay: 2.4, ease: 'power1.out'
        });
    }

    /* Scroll reveals */
    if (window.ScrollTrigger) {
        gsap.utils.toArray('.sheet:not(.sheet-hero)').forEach(sheet => {
            gsap.from(sheet, {
                y: 24, opacity: 0, duration: 0.6, ease: 'power2.out', immediateRender: false,
                scrollTrigger: { trigger: sheet, start: 'top 92%', once: true }
            });
        });

        gsap.from('.sched-row', {
            opacity: 0, x: -12, duration: 0.4, stagger: 0.05, ease: 'power2.out', immediateRender: false,
            scrollTrigger: { trigger: '.sched', start: 'top 88%', once: true }
        });
        gsap.from('.dwg', {
            opacity: 0, y: 18, duration: 0.5, stagger: 0.06, ease: 'power2.out', immediateRender: false,
            scrollTrigger: { trigger: '.register', start: 'top 92%', once: true }
        });

        window.addEventListener('resize', () => ScrollTrigger.refresh());
    }
});
