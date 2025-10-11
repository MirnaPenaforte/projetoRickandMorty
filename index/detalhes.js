document.addEventListener('DOMContentLoaded', () => {
    fetchCharacterDetails();
});

const API_BASE_URL = 'https://rickandmortyapi.com/api/';

/**
 * Funções auxiliares para buscar dados e retornar HTML em formato string.
 */

// Retorna uma string HTML para a seção de detalhes principais
function getCharacterInfoHtml(character) {
    return `
        <div class="details-main-section">
            <div class="details-image-area">
                <img src="${character.image}" alt="Foto de ${character.name}">
            </div>
            <div class="details-info-area">
                <h1>${character.name}</h1>
                <p><strong>Status:</strong> ${character.status}</p>
                <p><strong>Espécie:</strong> ${character.species}</p>
                ${character.type ? `<p><strong>Tipo:</strong> ${character.type}</p>` : ''}
                <p><strong>Gênero:</strong> ${character.gender}</p>
            </div>
        </div>
    `;
}

// Busca e retorna uma string HTML para a seção de Localização/Origem
async function getLocationInfoHtml(locationUrl, originUrl) {
    const fetchLocation = async (url) => {
        if (!url || url.includes('unknown')) {
            return { name: 'Desconhecida', type: 'N/A', dimension: 'N/A' };
        }
        try {
            const response = await fetch(url);
            return response.ok ? await response.json() : { name: 'Erro ao carregar', type: 'N/A', dimension: 'N/A' };
        } catch (e) {
            return { name: 'Erro de Rede', type: 'N/A', dimension: 'N/A' };
        }
    };

    const location = await fetchLocation(locationUrl);
    const origin = await fetchLocation(originUrl);

    return `
        <div id="locationInfo" class="details-section">
            <h2>Localização e Origem</h2>
            <div class="location-cards-container">
                <div class="location-card">
                    <h3>Localidade Atual</h3>
                    <p><strong>Nome:</strong> ${location.name}</p>
                    <p><strong>Tipo:</strong> ${location.type}</p>
                    <p><strong>Dimensão:</strong> ${location.dimension}</p>
                </div>
                <div class="location-card">
                    <h3>Origem (Primeira Aparição)</h3>
                    <p><strong>Nome:</strong> ${origin.name}</p>
                    <p><strong>Tipo:</strong> ${origin.type}</p>
                    <p><strong>Dimensão:</strong> ${origin.dimension}</p>
                </div>
            </div>
        </div>
    `;
}

async function getEpisodeListHtml(episodeUrls) {
    if (!episodeUrls || episodeUrls.length === 0) {
        return `<div id="episodeList" class="details-section">
                    <h2>Lista de Episódios (0)</h2>
                    <ul class="episode-list"><li>Nenhuma informação de episódio encontrada.</li></ul>
                </div>`;
    }

    const episodeIds = episodeUrls.map(url => url.substring(url.lastIndexOf('/') + 1));
    const episodesURL = `${API_BASE_URL}episode/${episodeIds.join(',')}`;

    let episodes = [];
    try {
        const response = await fetch(episodesURL);
        if (response.ok) {
            const data = await response.json();
            episodes = Array.isArray(data) ? data : [data];
        }
    } catch (e) {
        console.error("Erro ao buscar episódios:", e);
    }

    const episodesHtml = episodes.map(ep => `
        <li>
            <strong>${ep.episode}</strong> - ${ep.name} <span class="episode-date">(${ep.air_date})</span>
        </li>
    `).join('');

    return `
        <div id="episodeList" class="details-section">
            <h2>Lista de Episódios (${episodes.length})</h2>
            <ul class="episode-list">
                ${episodesHtml}
            </ul>
        </div>
    `;
}

async function fetchCharacterDetails() {
    const container = document.getElementById('detalhesContainer');
    const urlParams = new URLSearchParams(window.location.search);
    const characterId = urlParams.get('id');

    if (!characterId) {
        container.innerHTML = '<h1>Erro: ID do personagem não encontrado.</h1>';
        return;
    }

    const characterURL = `${API_BASE_URL}character/${characterId}`;

    try {
        const response = await fetch(characterURL);
        if (!response.ok) throw new Error(`Personagem ID ${characterId} não encontrado.`);

        const character = await response.json();

        document.title = `${character.name} - Rick and Morty`;

        
        const infoHtml = getCharacterInfoHtml(character);
        const locationHtml = await getLocationInfoHtml(character.location.url, character.origin.url);
        const episodeHtml = await getEpisodeListHtml(character.episode);

        container.innerHTML = infoHtml + locationHtml + episodeHtml;

    } catch (error) {
        console.error('Falha ao buscar detalhes do personagem:', error);
        container.innerHTML = `<h1>Erro ao carregar os dados.</h1><p>${error.message}</p>`;
    }
}