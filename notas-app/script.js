function adicionarNota(){

const input = document.getElementById("notaInput")
const lista = document.getElementById("listaNotas")

if(input.value.trim() === "") return

const nota = document.createElement("li")

nota.className = "list-group-item d-flex justify-content-between align-items-center"

nota.textContent = input.value

lista.appendChild(nota)

input.value = ""

}