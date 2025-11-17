let scriptURL = "https://script.google.com/macros/s/AKfycbyiK9l8ECa1yDP-wtxaoU5ZHFYS3hBJhTEcwQm1ThlzzAGegr-G_auva-0ZiCWnYJGTgw/exec";

let form = document.getElementById("form_content");

form.addEventListener(`submit` , (e)=>{
    e.preventDefault()
    fetch(scriptURL , {
        method:`POST`,
        body: new FormData(form),
    })
    .then((response) => {
        setTimeout(() => {
            localStorage.removeItem("cart")
            window.location.reload()
            
        },1000)
        alert("sueee")
    })
    .catch((error) => console.error(`eroor` , error.message ))
})
