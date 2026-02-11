
function getJoke() {
  fetch("https://official-joke-api.appspot.com/random_joke")
    .then(response => response.json())   // convert to JS object
    .then(data => {
      document.getElementById("setup").innerText = data.setup;
      document.getElementById("punchline").innerText = data.punchline;
    })
    .catch(error => {
      console.log("Error:", error);
    });
}
