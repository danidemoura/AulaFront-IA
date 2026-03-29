const body = document.body;
const toggleButton = document.getElementById('theme-toggle');
const storedTheme = localStorage.getItem('netflixTheme');

const setTheme = (theme) => {
    if (theme === 'light') {
        body.classList.add('light-mode');
        toggleButton.textContent = 'Modo Escuro';
        toggleButton.setAttribute('aria-label', 'Ativar modo escuro');
    } else {
        body.classList.remove('light-mode');
        toggleButton.textContent = 'Modo Claro';
        toggleButton.setAttribute('aria-label', 'Ativar modo claro');
    }
    localStorage.setItem('netflixTheme', theme);
};

if (toggleButton) {
    toggleButton.addEventListener('click', () => {
        const newTheme = body.classList.contains('light-mode') ? 'dark' : 'light';
        setTheme(newTheme);
    });
}

if (storedTheme === 'light') {
    setTheme('light');
} else {
    setTheme('dark');
}

const setPerfilAtivo = (nome, imagem) => {
    localStorage.setItem('perfilAtivoNome', nome);
    localStorage.setItem('perfilAtivoImagem', imagem);
};

const profileLinks = document.querySelectorAll('.profiles-container .profile a');
profileLinks.forEach(link => {
    link.addEventListener('click', () => {
        const nome = link.dataset.perfilNome || link.querySelector('figcaption')?.textContent.trim();
        const imagem = link.dataset.perfilImagem || link.querySelector('img')?.src;

        if (nome && imagem) {
            setPerfilAtivo(nome, imagem);
        }
    });
});
