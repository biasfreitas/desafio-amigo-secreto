const amigos = [];

function adicionarAmigo() {
  const input = document.getElementById("amigo");
  if (!input) {
    alert('Não encontrei o campo de texto com id="amigo" no HTML.');
    return;
  }

  const nome = input.value.trim();
  if (nome === "") {
    alert("Por favor, insira um nome.");
    return;
  }

  amigos.push(nome);
  input.value = "";
  atualizarLista();
}

function atualizarLista() {
 
  const lista = document.getElementById("listaAmigos");
  if (!lista) {
   
    return;
  }

  lista.innerHTML = "";
  for (let i = 0; i < amigos.length; i++) {
    const li = document.createElement("li");
    li.textContent = amigos[i];
    lista.appendChild(li);
  }
}


function sortearAmigo() {
  if (amigos.length === 0) {
    alert("A lista está vazia! Adicione pelo menos um amigo.");
    return;
  }

  const indice = Math.floor(Math.random() * amigos.length);
  const escolhido = amigos[indice];

  const resultado = document.getElementById("resultado");
  if (resultado) {
    resultado.innerHTML = `🎉 O amigo secreto é: <strong>${escolhido}</strong>`;
  } else {
   
    alert(`O amigo secreto é: ${escolhido}`);
  }
}


window.adicionarAmigo = adicionarAmigo;
window.sortearAmigo = sortearAmigo;

document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");
  if (form) form.addEventListener("submit", (e) => e.preventDefault());

  const btnAdd = document.getElementById("btn-adicionar");
  const btnSort = document.getElementById("btn-sortear");
  if (btnAdd) btnAdd.addEventListener("click", adicionarAmigo);
  if (btnSort) btnSort.addEventListener("click", sortearAmigo);
});
