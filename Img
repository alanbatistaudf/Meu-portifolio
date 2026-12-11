// 1. Menu Mobile Responsivo (Abre e fecha no celular)
const btnMenu = document.getElementById('btn-menu');
const navLinks = document.getElementById('nav-links');

btnMenu.addEventListener('click', () => {
    navLinks.classList.toggle('ativo');
});

// Fecha o menu automaticamente ao clicar em um link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('ativo');
    });
});

// 2. Interação no botão da página inicial
const btnSaudacao = document.getElementById('btn-saudacao');
const msgInterativa = document.getElementById('mensagem-interativa');

btnSaudacao.addEventListener('click', () => {
    const hora = new Date().getHours();
    let saudacao = 'Olá';

    if (hora >= 5 && hora < 12) {
        saudacao = 'Bom dia';
    } else if (hora >= 12 && hora < 18) {
        saudacao = 'Boa tarde';
    } else {
        saudacao = 'Boa noite';
    }

    msgInterativa.textContent = `${saudacao}, Prof. Eliel! Obrigado por visitar meu portfólio.`;
});

// 3. Atualiza o ano no rodapé automaticamente
document.getElementById('ano-atual').textContent = `© ${new Date().getFullYear()} - Todos os direitos reservados.`;
