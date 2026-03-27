export const fetchPokemon = async () => {
    // Basic Pokemon API fetch example since it was requested
    const res = await fetch('https://pokeapi.co/api/v2/pokemon/1');
    return res.json();
}
