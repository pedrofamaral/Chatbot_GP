// Menu mobile (hambúrguer) - Exemplo básico, precisa de um botão no HTML
// const mobileMenuButton = document.querySelector('.mobile-menu-button');
// const navMenu = document.querySelector('header nav ul');
// if (mobileMenuButton) {
//     mobileMenuButton.addEventListener('click', () => {
//         navMenu.classList.toggle('active');
//     });
// }

// Scroll suave para âncoras
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Botão "Voltar ao topo" - Adicionar botão no HTML se necessário
// window.addEventListener('scroll', () => {
//     const backToTopButton = document.querySelector('.back-to-top');
//     if (backToTopButton) {
//         if (window.scrollY > 200) {
//             backToTopButton.style.display = 'block';
//         } else {
//             backToTopButton.style.display = 'none';
//         }
//     }
// });

// if (document.querySelector('.back-to-top')) {
//     document.querySelector('.back-to-top').addEventListener('click', () => {
//         window.scrollTo({ top: 0, behavior: 'smooth' });
//     });
// }

// Banner de cookies simples (exemplo, precisa de HTML para o banner)
// const cookieBanner = document.querySelector('.cookie-banner');
// const acceptCookiesButton = document.querySelector('.accept-cookies');
// if (cookieBanner && acceptCookiesButton) {
//     if (!localStorage.getItem('cookiesAccepted')) {
//         cookieBanner.style.display = 'block';
//     }
//     acceptCookiesButton.addEventListener('click', () => {
//         localStorage.setItem('cookiesAccepted', 'true');
//         cookieBanner.style.display = 'none';
//     });
// }

// Fallback do iframe
const iframe = document.querySelector('.chatbot-container iframe');
const iframeFallback = document.querySelector('.iframe-fallback');

if (iframe && iframeFallback) {
    iframe.addEventListener('error', () => {
        iframe.style.display = 'none';
        iframeFallback.style.display = 'block';
    });

    // Verifica se o iframe pode ser carregado (exemplo simplificado)
    // Em um ambiente real, a detecção de bloqueio de iframe é mais complexa
    // e pode envolver a verificação de permissões ou erros de segurança.
    // Para este caso, o evento 'error' é o mais direto.
    // Se o iframe já estiver bloqueado por padrão pelo navegador (ex: por política de segurança), 
    // o evento 'error' pode não ser disparado. Uma abordagem mais robusta envolveria
    // tentar carregar o iframe e verificar se ele está acessível após um curto período.
    // Por simplicidade, estamos confiando no evento 'error' aqui.

    // Uma alternativa seria verificar se o iframe tem conteúdo após um tempo
    // setTimeout(() => {
    //     try {
    //         if (iframe.contentDocument.body.children.length === 0) {
    //             iframe.style.display = 'none';
    //             iframeFallback.style.display = 'block';
    //         }
    //     } catch (e) {
    //         // Provavelmente erro de Same-Origin Policy, o que significa que está bloqueado
    //         iframe.style.display = 'none';
    //         iframeFallback.style.display = 'block';
    //     }
    // }, 3000); // Espera 3 segundos para o iframe carregar
}

// Ajuste de altura do container do iframe (sem alterar o conteúdo do iframe)
// A altura do iframe já está definida com min-height: 700px e height: 100% no CSS.
// Se houver necessidade de ajuste dinâmico baseado no conteúdo do iframe (o que é difícil devido a Same-Origin Policy),
// seria necessário uma comunicação entre o iframe e a página pai, o que não é o escopo deste projeto.
// A altura mínima já garante que ele tenha um tamanho razoável.


