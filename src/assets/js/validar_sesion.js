//Vamos a validar si existe un token:
const token = localStorage.getItem("token")

if(!token){
    alert("Inicia tu Sesión")
    window.location.href = "../../login.html"
}else{
    const payload = JSON.parse(token)
    if(Date.now() > payload.exp) {
        alert("Tu sesion ha expirado.")
        window.location.href = "../../login.html"
    }
}