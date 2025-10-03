// Quando sai do campo CEP, busca no ViaCEP
document.getElementById("cep").addEventListener("blur", (evento) => {
    const elemento = evento.target;
    const cepInformado = elemento.value;

    if (!(cepInformado.length === 8)) return;

    fetch(`https://viacep.com.br/ws/${cepInformado}/json/`)
        .then(response => response.json())
        .then(data => {
            if (!data.erro) {
                document.getElementById('logradouro').value = data.logradouro;
                document.getElementById('bairro').value = data.bairro;
                document.getElementById('cidade').value = data.localidade;
                document.getElementById('estado').value = data.uf;
            } else {
                alert("CEP não encontrado");
            }
        })
        .catch(error => console.error("Erro ao buscar o CEP:", error));
});

// Quando a página carrega, preencher os campos com os dados salvos
window.onload = function() {
  document.getElementById("cep").value = localStorage.getItem("cep") || "";
  document.getElementById("logradouro").value = localStorage.getItem("logradouro") || "";
  document.getElementById("bairro").value = localStorage.getItem("bairro") || "";
  document.getElementById("cidade").value = localStorage.getItem("cidade") || "";
  document.getElementById("estado").value = localStorage.getItem("estado") || "";
  document.getElementById("numero").value = localStorage.getItem("numero") || "";
};

// Função para salvar os dados
function cadastrar() {
  localStorage.setItem("cep", document.getElementById("cep").value);
  localStorage.setItem("logradouro", document.getElementById("logradouro").value);
  localStorage.setItem("bairro", document.getElementById("bairro").value);
  localStorage.setItem("cidade", document.getElementById("cidade").value);
  localStorage.setItem("estado", document.getElementById("estado").value);
  localStorage.setItem("numero", document.getElementById("numero").value);

  alert("Dados cadastrados com sucesso!");
}
// Salva automaticamente sempre que o usuário digitar em qualquer input
document.querySelectorAll("input").forEach(input => {
  input.addEventListener("input", () => {
    localStorage.setItem(input.id, input.value);
  });
});

