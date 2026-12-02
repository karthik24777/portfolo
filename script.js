document.documentElement.classList.add('js');

// Typing effect that cycles through roles
(function () {
    const el = document.getElementById('typing');
    if (!el) return;
    const roles = ['Full-Stack Developer', 'Backend Developer', 'AI / ML Enthusiast', 'Data Analyst'];
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { el.textContent = roles[0]; return; }

    let r = 0, c = 0, deleting = false;
    function tick() {
        const word = roles[r];
        el.textContent = word.slice(0, c);
        let delay = deleting ? 40 : 90;
        if (!deleting && c === word.length) { deleting = true; delay = 1400; }
        else if (deleting && c === 0) { deleting = false; r = (r + 1) % roles.length; delay = 300; }
        else { c += deleting ? -1 : 1; }
        setTimeout(tick, delay);
    }
    tick();
})();

// Mobile menu
(function () {
    const btn = document.querySelector('.nav-toggle');
    const nav = document.getElementById('nav');
    if (!btn || !nav) return;
    btn.addEventListener('click', () => {
        const open = nav.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
        nav.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
    }));
})();

// Reveal on scroll
(function () {
    const items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
        items.forEach(i => i.classList.add('visible'));
        return;
    }
    const io = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
        });
    }, { threshold: 0.12 });
    items.forEach(i => io.observe(i));
})();

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
