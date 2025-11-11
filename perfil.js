async function carregarPerfil() {
    try {
        const token =localStorage.getItem("token");
        if (!token) {
            alert("realize login")
            Windon.location.href = "login.html"
        }
        const resposta = await fetch("http://127.0.0.1:3000/perfil", {
            headers:{
              "content-Type": "aplication/json",
              "authorization": "bearer" + token 
            }
        })
        // preencher os campos do"perfil.html" com os dados da "resposta"
        const dados = await resposta.json()
        if(dados.erro){
            alert("erro: " + dados.erro)
            window.location.href = "login.html"
        }


        document.getElementById("nome").value = dados.nome;
 
    } catch (erro) {
            alert(erro)
    }
}

document.addEventListener("DOMContentLoaded", carregarPerfil)