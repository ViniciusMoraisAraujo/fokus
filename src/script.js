const html = document.querySelector('html');
const focoBt = document.querySelector('.app__card-button--foco');
const curtoBt = document.querySelector('.app__card-button--curto');
const longoBt = document.querySelector('.app__card-button--longo');
const banner = document.querySelector('.app__image');
const title = document.querySelector('.app__title');
const buttons = document.querySelectorAll('.app__card-button');
const musicaFocoInput = document.querySelector('#alternar-musica');
const musica = new Audio('/src/assets/sounds/luna-rise-part-one.mp3');

buttons.forEach(button => {
    button.addEventListener('click', () =>{
        const contextoSelecionado = button.dataset.contexto;
        alterarContexto(contextoSelecionado);
    })
})


function alterarContexto(newContext){
    buttons.forEach(function(btn){
        btn.classList.remove('active');
    })
    html.setAttribute('data-contexto', `${newContext}`);
    banner.setAttribute('src', `/src/assets/images/${newContext}.png`);
    switch (newContext) {
        case "foco":
            title.innerHTML = `
            Otimize sua produtividade,<br>
                <strong class="app__title-strong">mergulhe no que importa.</strong>`
            break;
        case "descanso-curto":
            title.innerHTML = `Que tal dar uma respirada?<br>
                <strong class="app__title-strong"> Faça uma pausa curta! </strong>`
                break;
        case "descanso-longo":
            title.innerHTML = `Hora de voltar à superfície.<br>
                <strong class="app__title-strong"> Faça uma pausa longa. </strong>`
            break;
        default:
            break;
    }
    const btnForActive = document.querySelector(`.app__card-button[data-contexto="${newContext}"]`);
    if(btnForActive){
        btnForActive.classList.add('active');
    }
}