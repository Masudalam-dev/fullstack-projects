const keyboardLetters = [
    "q", "w", "e", "r", "t", "y", "u", "i", "o", "p",
    "a", "s", "d", "f", "g", "h", "j", "k", "l",
    "z", "x", "c", "v", "b", "n", "m"
];

async function getRandomJokes() {
  try {
    const response = await fetch("https://v2.jokeapi.dev/joke/Any?type=twopart");

    if(!response.ok) {
      throw new Error("Could not fetch joke");
    }

    const data = await response.json();
    console.log(data.setup)
    console.log(data.delivery);
    
  }
  catch(error) {
    console.log("Something went wrong: ", error);
  }

}

$(document).on("keydown", (event) => {

  const pressedKey = event.key;
  if (keyboardLetters.includes(pressedKey)) {
    const jokeText = getRandomJokes();
    
    if(jokeText) {
      alert(jokeText)
    }
    
  }
    
})
