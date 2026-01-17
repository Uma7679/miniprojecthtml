const URL = "https://api.thecatapi.com/v1/images/search?limit=10"
let images = document.querySelector("#images");
let btn = document.querySelector("#btn");


const getImg = async () => {
    let response = await fetch(URL);//json
    console.log(response);
    let imgs = await response.json();//object
    console.log(imgs);
    images.src = imgs[0].url;
}

btn.addEventListener("click", getImg);