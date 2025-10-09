//armazeno o valor da api em uma variavel
const URL = 'https://rickandmortyapi.com/api'


//crio uma funcão que vai chamar minha Api
 async function CallApi () {
    const resp = await fetch(URL);
    if (resp.status=== 200) {
        const obj = await resp.json();
        const data = JSON.stringify(obj)
        console.log(data)
        return data
    }
}

async function mapApi() {
    const resp = await fetch(URL);
    if (resp.status=== 200) {
        const obj = await resp.json();
        return Object.entries(obj);
    }
}
CallApi()
mapApi()