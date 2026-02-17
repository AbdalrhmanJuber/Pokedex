import { cleanInput } from "./cleanInput.js";
import type { State } from "./state.js";

export function startREPL(state: State) {
  state.rl.prompt();

  let processing = Promise.resolve();

  state.rl.on("line", (input: string) => {
    processing = processing.then(async () => {
      const words = cleanInput(input);

      if (words.length === 0) {
        state.rl.prompt();
        return;
      }

      const commandName = words[0];
      const command = state.commands[commandName];

      if (command) {
        try {
          const args = words.slice(1);
          await command.callback(state, ...args);
        } catch (error) {
          console.error(error);
        }
      } else {
        console.log("Unknown command");
      }

      state.rl.prompt();
    });
  });
}
