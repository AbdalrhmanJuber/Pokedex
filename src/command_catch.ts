import type { State } from "./state.js";

export async function commandCatch(state: State, ...args: string[]): Promise<void> {
  if (args.length === 0) {
    console.log("Please provide a Pokemon name to catch");
    return;
  }

  const pokemonName = args[0].toLowerCase();
  
  console.log(`Throwing a Pokeball at ${pokemonName}...`);

  // Check if already caught
  if (state.pokedex[pokemonName]) {
    console.log(`You already have ${pokemonName} in your Pokedex!`);
    return;
  }

  try {
    const pokemon = await state.pokeapi.fetchPokemon(pokemonName);
    
    // Calculate catch chance based on base experience
    // Higher base experience = harder to catch
    const catchChance = Math.max(0.1, 1 - (pokemon.base_experience / 300));
    const roll = Math.random();
    
    if (roll < catchChance) {
      // Caught!
      state.pokedex[pokemonName] = pokemon;
      console.log(`${pokemonName} was caught!`);
      console.log("You may now inspect it with the inspect command.");
    } else {
      // Escaped
      console.log(`${pokemonName} escaped!`);
    }
  } catch (error) {
    console.log(`Failed to catch ${pokemonName}. Pokemon not found.`);
  }
}
