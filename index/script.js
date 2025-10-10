//crio uma funcão que vai chamar minha Api
 async function CallApi () {
    
    const URL = 'https://rickandmortyapi.com/api/character'

    const resp = await fetch(URL);
    if (resp.status=== 200) {
        const obj = await resp.json();
        console.log(obj)
        return obj.results;
    }
}
//chamo a funcão
CallApi()
    .then(arrayDePersonagens => {
        const container = document.getElementById('Cardsconteiner');

        
        arrayDePersonagens.forEach(personagem => {

            const linkElement = document.createElement('a');
            const imgElement = document.createElement('img');

            linkElement.classList.add('personagemCard');

            imgElement.src = personagem.image;
            imgElement.alt = `Foto de ${personagem.name}`;

            linkElement.href = `personagem.html?id=${personagem.id}`;
            linkElement.textContent = `ID ${personagem.id}: ${personagem.name}`;

            linkElement.prepend(imgElement);
            container.appendChild(linkElement);
        });
    });

