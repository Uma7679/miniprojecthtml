let btn = document.getElementById("btn")
let joke = document.getElementById("joke")

const baseUrl = 'https://jokes-always.p.rapidapi.com/';
const typeOfJoke = 'drJoke'
const url = baseUrl + typeOfJoke;

const options = {
    method: 'GET',
    headers: {
        'x-rapidapi-key': '94f138002dmsh024edd18f4a745bp1308ddjsn0250011d710a',
        'x-rapidapi-host': 'jokes-always.p.rapidapi.com'
    }
};

btn.addEventListener("click", async ()=>{
    // console.log("Hellooooo")

    try {
        // console.log((new Date()).getTime());
        const response = await fetch(url, options);
        const result = await response.text();
        const jokeMessage = JSON.parse(result).data;
        console.log(jokeMessage);
        joke.innerText = jokeMessage;
    } catch (error) {
        console.error(error);
    }
})
