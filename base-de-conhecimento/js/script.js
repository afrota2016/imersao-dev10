
let cardContainer = document.querySelector(".card-container");
let dados = [];

// Função para carregar os dados do JSON e renderizar os cards iniciais
async function carregarDados() {
    try {
        const resposta = await fetch("json/data.json");
        dados = await resposta.json();
        renderizarCards(dados);
    } catch (error) {
        console.error("Erro ao carregar os dados:", error);
    }
}

// Função de busca que filtra os dados já carregados
function iniciarBusca() {
    const termoBusca = document.getElementById('campo-busca').value.toLowerCase();
    
    if (termoBusca.trim() === '') {
        renderizarCards(dados); // Se a busca estiver vazia, mostra todos os cards
        return;
    }

    const resultados = dados.filter(item =>
        item.nome.toLowerCase().includes(termoBusca) ||
        item.descricao.toLowerCase().includes(termoBusca)
    );

    renderizarCards(resultados);
}

function renderizarCards(items) {
    cardContainer.innerHTML = ''; // Limpa os cards existentes
    for (const item of items) {
        const article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
            <h2>${item.nome}</h2>
            <p>${item.descricao}</p>
            <p>Ano de criação: ${item.data_criacao}</p>
            <a href="${item.link}" target="_blank">Saiba mais</a>
        `;
        cardContainer.appendChild(article);
    }
}

// Carrega os dados quando a página é carregada
window.addEventListener('DOMContentLoaded', carregarDados);
