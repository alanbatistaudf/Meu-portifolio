// 1. Menu mobile
const btnMenu = document.getElementById('btn-menu');
const navLinks = document.getElementById('nav-links');

btnMenu.addEventListener('click', () => {
    const aberto = navLinks.classList.toggle('ativo');
    btnMenu.classList.toggle('aberto', aberto);
    btnMenu.setAttribute('aria-expanded', aberto);
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('ativo');
        btnMenu.classList.remove('aberto');
        btnMenu.setAttribute('aria-expanded', 'false');
    });
});

// 2. Ano automático no rodapé
document.getElementById('ano-atual').textContent =
    `© ${new Date().getFullYear()} — Todos os direitos reservados.`;

// 3. Revelar elementos ao rolar a página
const observador = new IntersectionObserver(entradas => {
    entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
            entrada.target.classList.add('visivel');
            observador.unobserve(entrada.target);
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => observador.observe(el));
