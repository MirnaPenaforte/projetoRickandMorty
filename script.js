let currentPage = 1;
url = "https://rickandmortyapi.com/api/character"

async function CallApi(url) {

    document.getElementById('Cardsconteiner').innerHTML = '';

    const resp = await fetch(url);
    if (resp.status === 200) {
        const data = await resp.json();
        renderCards(data.results);
        return data.info;
    }
    
    return null;
}

function renderCards(arrayDePersonagens) {
    const container = document.getElementById('Cardsconteiner');

    arrayDePersonagens.forEach(personagem => {

        const linkElement = document.createElement('a');
    
        linkElement.classList.add('personagemCard');

        const imgElement = document.createElement('img');
        imgElement.src = personagem.image;
        imgElement.alt = `Foto de ${personagem.name}`;

        const textContainer = document.createElement('div');
        textContainer.classList.add('card-text-wrapper');

        const nameElement = document.createElement('p');
        nameElement.textContent = personagem.name;
        nameElement.classList.add('card-name'); 
        const idElement = document.createElement('p');
        idElement.textContent = `Especie: ${personagem.species}`;
        idElement.classList.add('card-id'); 
        linkElement.href = `personagem.html?id=${personagem.id}`;

        linkElement.appendChild(imgElement);
        textContainer.appendChild(nameElement);
        textContainer.appendChild(idElement);
        linkElement.appendChild(textContainer);
        container.appendChild(linkElement);
    });
}


const initialURL = `https://rickandmortyapi.com/api/character?page=${currentPage}`;
CallApi(initialURL);
let info = {};

async function CallApi(url) {
    document.getElementById('Cardsconteiner').innerHTML = '';
    const resp = await fetch(url);
    if (resp.status === 200) {
        const data = await resp.json();
        renderCards(data.results);

        info = data.info;
        return info;
    }
    return null;
}


function nextPage() {
    if (info.next) {
        CallApi(info.next);
        currentPage++;
    }
}

function previousPage() {
    if (info.prev) {
        CallApi(info.prev);
        currentPage--;
    }
}

function searchCharacterByName() {
    
    const inputElement = document.getElementById('characterId');
    const nameToSearch = inputElement.value.trim();

    
    if (nameToSearch.length === 0) {
        CallApi(`https://rickandmortyapi.com/api/character?page=1`);
        return;
    }

    const searchURL = `https://rickandmortyapi.com/api/character/?name=${nameToSearch}`;
    CallApi(searchURL);
    inputElement.value = '';
}

document.getElementById('btnSearch').addEventListener('click', function (event) {
    event.preventDefault();
    searchCharacterByName(); 
});