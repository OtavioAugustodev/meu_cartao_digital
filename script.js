// Configurações dos links de redes sociais
// SUBSTITUA OS LINKS ABAIXO PELOS SEUS LINHAS REAIS
const socialLinks = {
    linkedin: 'https://www.linkedin.com/in/seu-perfil',
    github: 'https://github.com/seu-usuario',
    instagram: 'https://www.instagram.com/seu-perfil',
    email: 'mailto:joao.silva@exemplo.com'
};

// Função para mostrar notificação moderna
function mostrarNotificacao(mensagem, tipo = 'info') {
    const notification = document.getElementById('notification');
    
    // Ícones diferentes para cada tipo
    const icons = {
        linkedin: '<i class="fab fa-linkedin-in"></i>',
        github: '<i class="fab fa-github"></i>',
        instagram: '<i class="fab fa-instagram"></i>',
        email: '<i class="fas fa-envelope"></i>',
        info: '<i class="fas fa-info-circle"></i>'
    };
    
    const icon = icons[tipo] || icons.info;
    
    notification.innerHTML = `${icon} <span>${mensagem}</span>`;
    notification.classList.add('show');
    
    // Esconder notificação após 2 segundos
    setTimeout(() => {
        notification.classList.remove('show');
    }, 2000);
}

// Função para redirecionar com segurança
function redirecionar(url, nomeRede) {
    if (!url || url === '#') {
        console.error(`URL do ${nomeRede} não configurada`);
        mostrarNotificacao(`⚠️ Configure o link do ${nomeRede} no arquivo script.js`, 'info');
        return;
    }
    
    // Log no console para desenvolvimento
    console.log(`🚀 Redirecionando para: ${nomeRede} - ${url}`);
    
    // Mostrar notificação de sucesso
    mostrarNotificacao(`✓ Redirecionando para ${nomeRede}...`, nomeRede.toLowerCase());
    
    // Pequeno delay para a notificação ser vista
    setTimeout(() => {
        if (nomeRede === 'E-mail') {
            window.location.href = url;
        } else {
            window.open(url, '_blank', 'noopener,noreferrer');
        }
    }, 300);
}

// Funções específicas para cada rede social
function abrirLinkedIn() {
    redirecionar(socialLinks.linkedin, 'LinkedIn');
}

function abrirGitHub() {
    redirecionar(socialLinks.github, 'GitHub');
}

function abrirInstagram() {
    redirecionar(socialLinks.instagram, 'Instagram');
}

function abrirEmail() {
    redirecionar(socialLinks.email, 'E-mail');
}

// Adicionar efeito de ripple nos botões
function addRippleEffect(element) {
    element.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        ripple.classList.add('ripple');
        this.appendChild(ripple);
        
        const x = e.clientX - e.target.getBoundingClientRect().left;
        const y = e.clientY - e.target.getBoundingClientRect().top;
        
        ripple.style.left = `${x}px`;
        ripple.style.top = `${y}px`;
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
}

// Adicionar animação suave ao carregar a página
document.addEventListener('DOMContentLoaded', () => {
    console.log('✅ Cartão Digital carregado com sucesso!');
    console.log('📱 Configure seus links no arquivo script.js');
    
    // Adicionar listeners para os botões
    const linkedinBtn = document.getElementById('linkedin-btn');
    const githubBtn = document.getElementById('github-btn');
    const instagramBtn = document.getElementById('instagram-btn');
    const emailBtn = document.getElementById('email-btn');
    
    if (linkedinBtn) linkedinBtn.addEventListener('click', abrirLinkedIn);
    if (githubBtn) githubBtn.addEventListener('click', abrirGitHub);
    if (instagramBtn) instagramBtn.addEventListener('click', abrirInstagram);
    if (emailBtn) emailBtn.addEventListener('click', abrirEmail);
    
    // Adicionar efeito de entrada suave
    document.querySelector('.card').style.animation = 'fadeInUp 0.6s ease-out';
    
    // Mostrar mensagem de boas-vindas
    setTimeout(() => {
        mostrarNotificacao('✨ Bem-vindo ao meu cartão digital!', 'info');
    }, 500);
});

// Adicionar CSS para o efeito ripple
const style = document.createElement('style');
style.textContent = `
    .link-card {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Console com informações de configuração
console.log('%c📱 Cartão Digital Profissional', 'color: #667eea; font-size: 16px; font-weight: bold;');
console.log('%cConfigure seus links editando o objeto "socialLinks" no script.js', 'color: #764ba2; font-size: 12px;');
console.log('%cLinks disponíveis: LinkedIn, GitHub, Instagram e E-mail', 'color: #4caf50; font-size: 12px;');

// Detectar se está em dispositivo móvel
if (/Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
    console.log('📱 Detectado dispositivo móvel');
    document.querySelector('.link-card').style.cursor = 'pointer';
}