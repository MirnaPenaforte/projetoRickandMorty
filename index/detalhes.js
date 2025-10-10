//essa função pega uma url, no caso a clicada, e isola o parametro ID dela. retun.get('id')
function getPersonagemIdFromUrl() {
    const params = new URLSearchParams(window.location.search);
    return params.get('id');
}

const URLapi = 'https://rickandmortyapi.com/api/character/';
const detalhesContainer = 'detalhesContainer';

async function carregarDetalhes() {

    const personagemId = getPersonagemIdFromUrl();

    const container = document.getElementById("detalhesContainer");

    const URL_COMPLETA = `${URLapi}${personagemId}`;
    const resp = await fetch(URL_COMPLETA);
    const personagem = await resp.json();
    renderizarDetalhes(personagem, container);
}

function renderizarDetalhes(personagem, container) {
    container.innerHTML = '';

    const detalhesConteudo = document.createElement('div');
    detalhesConteudo.classList.add('detalhes');

    const IdContainer = document.createElement('div');
    IdContainer.classList.add('IdContainer');

    const img = document.createElement('img');
    img.src = personagem.image;
    img.alt = personagem.name;
    img.classList.add('detalheImg');

    const name = document.createElement('h1');
    name.textContent = personagem.name;
    name.classList.add('H1detalhe');

    IdContainer.appendChild(img);
    IdContainer.appendChild(name);


    const dadosContainer = document.createElement('div');
    dadosContainer.classList.add('dadosContainer');

    const status = document.createElement('p');
    status.innerHTML = `<strong>Status:</strong> ${personagem.status}`;
    status.classList.add('status');

    const species = document.createElement('p');
    species.innerHTML = `<strong>Espécie:</strong> ${personagem.species}`;
    species.classList.add('especie');

    const origin = document.createElement('p');
    origin.innerHTML = `<strong>Origem:</strong> ${personagem.origin.name}`;
    origin.classList.add('origin');
    
    const type = document.createElement('p'); 
    type.innerHTML = `<strong>Tipo:</strong> ${personagem.type || 'Desconhecido'}`;
    type.classList.add('type');

    const location = document.createElement('p');
    location.innerHTML = `<strong>Localização:</strong> ${personagem.location.name}`;
    location.classList.add('location');

    dadosContainer.appendChild(status);
    dadosContainer.appendChild(species);
    dadosContainer.appendChild(origin);
    dadosContainer.appendChild(type);
    dadosContainer.appendChild(location); 

    const episodioContainer = document.createElement('div');
    episodioContainer.classList.add('episodioContainer');

    const epTitle = document.createElement('h3');
    epTitle.textContent = 'Aparece em:';
    episodioContainer.appendChild(epTitle);

    
    detalhesConteudo.appendChild(IdContainer);
    detalhesConteudo.appendChild(dadosContainer);
    detalhesConteudo.appendChild(episodioContainer);

    
    container.appendChild(detalhesConteudo);
}

carregarDetalhes();