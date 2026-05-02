/**
 * Sistema de Dark Mode e Light Mode
 * Gerencia a alternância de temas e persiste a preferência do usuário
 */

// Elementos do DOM
const themeToggleButton = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;
const body = document.body;

// Chave para armazenar preferência no localStorage
const THEME_STORAGE_KEY = 'netflix-theme-preference';

/**
 * Inicializa o tema baseado nas preferências salvas ou na preferência do sistema
 */
function initializeTheme() {
    // Verifica se há uma preferência salva no localStorage
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    
    if (savedTheme) {
        // Usa a preferência salva
        applyTheme(savedTheme);
    } else {
        // Verifica a preferência do sistema operacional
        const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const initialTheme = prefersDarkMode ? 'dark' : 'light';
        applyTheme(initialTheme);
    }
}

/**
 * Aplica o tema solicitado e atualiza o DOM
 * @param {string} theme - 'dark' ou 'light'
 */
function applyTheme(theme) {
    if (theme === 'light') {
        body.classList.add('light-mode');
        htmlElement.setAttribute('data-theme', 'light');
        updateThemeIcon('☀️');
    } else {
        body.classList.remove('light-mode');
        htmlElement.setAttribute('data-theme', 'dark');
        updateThemeIcon('🌙');
    }
    
    // Salva a preferência no localStorage
    localStorage.setItem(THEME_STORAGE_KEY, theme);
}

/**
 * Alterna entre os temas
 */
function toggleTheme() {
    // Verifica qual tema está ativo
    const isLightMode = body.classList.contains('light-mode');
    
    // Aplica o tema oposto
    const newTheme = isLightMode ? 'dark' : 'light';
    applyTheme(newTheme);
    
    // Feedback visual: anima o ícone
    animateThemeToggle();
}

/**
 * Atualiza o ícone do botão de alternância
 * @param {string} icon - O ícone a ser exibido
 */
function updateThemeIcon(icon) {
    const iconElement = themeToggleButton.querySelector('.theme-toggle__icon');
    if (iconElement) {
        iconElement.textContent = icon;
    }
}

/**
 * Anima o ícone quando o tema é alternado
 */
function animateThemeToggle() {
    themeToggleButton.style.transform = 'scale(1.1) rotate(20deg)';
    
    setTimeout(() => {
        themeToggleButton.style.transform = 'scale(1) rotate(0deg)';
    }, 300);
}

/**
 * Event Listeners
 */

// Adiciona listener ao botão de alternância
themeToggleButton.addEventListener('click', toggleTheme);

// Adiciona listener para mudanças de preferência do sistema
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem(THEME_STORAGE_KEY)) {
        const newTheme = e.matches ? 'dark' : 'light';
        applyTheme(newTheme);
    }
});

const PROFILE_NAME_STORAGE_KEY = 'perfilAtivoNome';
const PROFILE_IMAGE_STORAGE_KEY = 'perfilAtivoImagem';

function saveActiveProfile(event) {
    event.preventDefault();

    const profileLink = event.currentTarget;
    const nomePerfil = profileLink.dataset.perfilNome;
    const imagemPerfil = profileLink.dataset.perfilImagem;

    if (nomePerfil && imagemPerfil) {
        localStorage.setItem(PROFILE_NAME_STORAGE_KEY, nomePerfil);
        localStorage.setItem(PROFILE_IMAGE_STORAGE_KEY, imagemPerfil);
    }

    window.location.href = profileLink.href;
}

function initializeProfileLinks() {
    const profileLinks = document.querySelectorAll('.perfil');
    profileLinks.forEach(link => {
        link.addEventListener('click', saveActiveProfile);
    });
}

// Inicializa o tema e os links de perfil quando a página carrega
document.addEventListener('DOMContentLoaded', () => {
    initializeTheme();
    initializeProfileLinks();
});

// Fallback caso o DOM já esteja pronto
if (document.readyState !== 'loading') {
    initializeTheme();
    initializeProfileLinks();
}
