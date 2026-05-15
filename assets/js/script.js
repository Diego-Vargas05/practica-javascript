const container = document.getElementById("pokemon-container");

const totalPokemons = 50;

// traer cada pokemon
async function getPokemon(id){

    const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${id}`
    );

    const pokemon = await response.json();

    createCard(pokemon);
}


function createCard(pokemon){

    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
        <h2>${pokemon.name.toUpperCase()}</h2>

        <img src="${pokemon.sprites.front_default}">

        <p> ID: ${pokemon.id}</p>
        <p> Altura: ${pokemon.height}</p>
        <p> Peso: ${pokemon.weight}</p>
        <p> Tipo: ${pokemon.types[0].type.name}</p>
    `;

    container.appendChild(card);
}


for(let i = 1; i <= totalPokemons; i++){
    getPokemon(i);
}