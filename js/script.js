// Escreva o seu JavaScript aqui
const linkMenu = document.querySelectorAll('.menu a');

linkMenu.forEach((link) => {
    link.addEventListener('click' , (evento) => {
        evento.preventDefault();

        const destino = document.querySelector(
            link.getAttribute('href')
        );

        if (destino){
            destino.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

const cartoes = document.querySelectorAll('.cartao');
const recursos = document.querySelector('.recursos');

const mensagem = document.createElement('p');

mensagem.setAttribute('aria-live', 'polite');
recursos.appendChild(mensagem);

cartoes.forEach((cartao) => {
    cartao.addEventListener('click', () => {
        cartoes.forEach((outrocartao) => {
            outrocartao.classList.remove('selecionado');
        });
        cartao.classList.add('selecionado');
        const nome = cartao.querySelector('h3').textContent;
        mensagem.textContent = 'Você selecionou:' + nome;
    })
});