let submitButton = document.getElementById("button");

let submitData = () => {
    console.log("Buuton clicked");
}

document.getElementById("form").addEventListener("submit", (e)=>{
    e.preventDefault()
})