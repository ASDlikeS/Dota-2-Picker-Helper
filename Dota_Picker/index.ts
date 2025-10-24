import { chooseHero } from "./chooseHero";
import { mmPickMode } from "./mmPickMode";

const mode =
  "\t\t\tChoose the mode.\n1. Matchmaking pick heroes\n2. Show all counterpicks heroes and countered by ... ";

process.stdout.write(mode);

for await (const line of console) {
  const input = line.trim();
  if (input === "1") {
    console.log(`You chose: Matchmaking pick heroes`);
    mmPickMode();
  } else if (input === "2") {
    console.log(`You chose: All counterpicks heroes and countered by`);
    chooseHero();
  } else {
    console.log(
      "Unexpected option. Type 'Y' to exit or any other key to try again."
    );
    const answer = prompt("> ");
    if (answer?.trim().toUpperCase() === "Y") {
      console.log("Exiting... Coming soon!");
      process.exit(0);
    }
  }
  process.stdout.write(mode);
}
