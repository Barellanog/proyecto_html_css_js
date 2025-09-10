const loginForm = document.getElementById("loginForm")

loginForm.addEventListener("submit", (event)=>{
    event.preventDefault()

    const email = document.getElementById("email").value
    const password = document.getElementById("password").value
    
    if(email==="admin@gmail.com" && password==="123456789"){
        //Un payload es la informacion que almaceno en un token
        const payload = {
            email,
            rol: "admin",
            exp: Date.now() + (60000*15)
        }
        //Ahora crearemos el token con su información
        const token = btoa( JSON.stringify(payload) )
        localStorage.setItem("token",token)
        window.location.href = "src/admin/admin.html"
    }

})