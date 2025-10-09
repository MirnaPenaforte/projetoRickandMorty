//pego o input do usuario e atribuo ele a variavel
const characterId = document.getElementById('characterId');

//cria uma função que vai carregar as informações da api
const fetchApi = async (value) => {
    const result = await fetch(`https://rickandmortyapi.com/api/character/${value}`);
    const data = await result.json();
    return data;
};

// Função para preencher os cards na tela
const fillCards = async () => {
    // Pega todos os elementos com a classe 'card'
    const cards = document.querySelectorAll('.card');
    
    // Cria um array de Promises, uma para cada card
    const characterPromises = Array.from(cards).map((_, index) => {
        // Busca o personagem com ID correspondente (1, 2, 3, ...)
        return fetchApi(index + 1);
    });

    // Espera todas as buscas terminarem
    const characters = await Promise.all(characterPromises);

    // Preenche cada card com os dados do personagem correspondente
    cards.forEach((card, index) => {
        const character = characters[index];
        card.querySelector('.content').textContent = `ID: ${character.id} - Nome: ${character.name}`;
        card.querySelector('.img').src = character.image;
        card.querySelector('.img').alt = `Imagem do personagem ${character.name}`;
    });
};

(async () => {
    await fillCards();
})();
