//Vamos a validar si existe un token:
const token = localStorage.getItem("token")

if(!token){
    alert("Inicia tu Sesión")
    window.location.href = "../../login.html"
}else{
    const payload = JSON.parse(atob(token))
    if(Date.now() > payload.exp) {
        localStorage.removeItem("token")
        alert("Tu sesion ha expirado.")
        window.location.href = "../../login.html"
    }
}

const btnLogOut = document.getElementById("btnLogout")
btnLogOut.addEventListener("click", ()=>{
    localStorage.removeItem("token")
    window.location.href = "../../index.html"
})