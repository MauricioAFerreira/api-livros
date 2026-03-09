const botao = document.getElementById('botaoPesquisar');

botao.addEventListener("click", async function(){

    //Buscar livro pelo título

    let nome = document.getElementById("nome").value

    const url = `https://openlibrary.org/search.json?title=${nome}`;

    let resposta = await fetch(url);

    let dados = await resposta.json();

    let livros = dados.docs;

    let divResultado = document.getElementById("resultado");
    divResultado.innerHTML = "<p>Buscando...</p>"
    divResultado.innerHTML = `<h2>O livro encotrando foi: ${livros[0].title}</h2>`;

    //Capa dos livros

    let capaId = livros[0].cover_i;

    const urlCapa = `https://covers.openlibrary.org/b/id/${capaId}-M.jpg`;

    divResultado.innerHTML = `
    <h2>${livros[0].title}</h2>
    <img src="${urlCapa}" alt="Capa do livro" style="width: 200px; border-radius: 8px;">
`;
})