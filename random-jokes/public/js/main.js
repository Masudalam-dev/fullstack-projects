const keyboardLetters = [
    "q", "w", "e", "r", "t", "y", "u", "i", "o", "p",
    "a", "s", "d", "f", "g", "h", "j", "k", "l",
    "z", "x", "c", "v", "b", "n", "m"
];

let preLoadJokes = [];

async function getRandomJokes() {
  try {
    const response = await fetch("https://v2.jokeapi.dev/joke/Programming?type=single&amount=10");

    if(!response.ok) {
      throw new Error("Could not fetch joke");
    }

    const data = await response.json();
    preLoadJokes.push(...data.jokes);
    
  }
  catch(error) {
    console.log("Something went wrong: ", error);
  }

}
getRandomJokes();

$(document).on("keydown", (event) => {
  if (event.repeat) return;
  
  const pressedKey = event.key.toLowerCase();
  if (keyboardLetters.includes(pressedKey)) {
    const nextJoke = preLoadJokes.shift();
    if (nextJoke) {
      alert(nextJoke.joke)
    }

    if(preLoadJokes.length <= 3) {
      getRandomJokes();
    }
  }
    
})



