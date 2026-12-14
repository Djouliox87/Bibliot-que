let pokemons;
let searchPokemons = [];
const pokeList = document.querySelector(".poke-list");
 
const searchInput = document.querySelector("search")

fetch("pokemons.json")
    .then ((response) => response.json())
    .then((data) => {
        pokemons = data;
        searchPokemons = data
        console.log(pokemons);
 
        pokemons.forEach(pokemon => {
            const pokeArticle = document.createElement("article");
            pokeArticle.classList.add("poke-card");
 
            const pokeTitle = document.createElement("h2");
            pokeTitle.textContent = pokemon.name;
 
            const pokeImage = document.createElement("img");
            pokeImage.src = pokemon.image;
            pokeImage.alt = pokemon.name;
 
            pokeArticle.appendChild(pokeTitle);
            pokeArticle.appendChild(pokeImage);
 
            pokeList.appendChild(pokeArticle);
 
            const typeList = document.createElement("ul");
            const types = pokemon.types;
 
            types.forEach((type) =>{
                const li = document.createElement("li");
                li.textContent = type;
                typeList.appendChild(li);
            })
 
            pokeArticle.appendChild(typeList);

        });
});
 
searchInput.addEventListener("input",() => {
    const search = searchInput.value;
    
     searchPokemons = pokemons.filter((pokemon) => pokemon.name.toLowerCase.includes(search.toLowerCase()));
})
