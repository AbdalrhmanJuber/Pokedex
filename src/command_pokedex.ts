import type { State } from "./state.js";

export async function commandPokedex(state: State): Promise<void> {
  console.log("Your Pokedex:");
  
  const caughtPokemon = Object.keys(state.pokedex);
  
  if (caughtPokemon.length === 0) {
    console.log(" - (empty)");
    return;
  }
  
  for (const pokemonName of caughtPokemon) {
    console.log(` - ${pokemonName}`);
  }
}
