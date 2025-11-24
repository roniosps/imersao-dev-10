let cardContainer = document.querySelector(".card-container");
let campoBusca = document.querySelector("#input-busca"); // Corrigido para corresponder ao ID do HTML
let dados = [];

campoBusca.addEventListener("keydown", (event) => {
    // Verifica se a tecla pressionada foi 'Enter'
    if (event.key === "Enter") {
        iniciarBusca();
    }
});

document.addEventListener("DOMContentLoaded", () => {
    const titulo = document.querySelector("#titulo-principal");
    const textoTitulo = "Alura [versão 10.0.26200.7171]\n(c) Alura Corporation. Todos os direitos reservados.\nImersão Dev com Google Gemini 10ª Edição";
    
    // Inicia a digitação do título e, quando terminar, chama a função para mostrar a arte ASCII
    efeitoDigitacao(titulo, textoTitulo, 50, () => {
        const asciiElement = document.querySelector("#ascii-art");
        const asciiArt = `
               AAA               lllllll                                                      
              A:::A              l:::::l                                                      
             A:::::A             l:::::l                                                      
            A:::::::A            l:::::l                                                      
           A:::::::::A            l::::l uuuuuu    uuuuuu rrrrr   rrrrrrrrr   aaaaaaaaaaaaa   
          A:::::A:::::A           l::::l u::::u    u::::u r::::rrr:::::::::r  a::::::::::::a  
         A:::::A A:::::A          l::::l u::::u    u::::u r:::::::::::::::::r aaaaaaaaa:::::a 
        A:::::A   A:::::A         l::::l u::::u    u::::u rr::::::rrrrr::::::r         a::::a 
       A:::::A     A:::::A        l::::l u::::u    u::::u  r:::::r     r:::::r  aaaaaaa:::::a 
      A:::::AAAAAAAAA:::::A       l::::l u::::u    u::::u  r:::::r     rrrrrrraa::::::::::::a 
     A:::::::::::::::::::::A      l::::l u::::u    u::::u  r:::::r           a::::aaaa::::::a 
    A:::::AAAAAAAAAAAAA:::::A     l::::l u:::::uuuu:::::u  r:::::r          a::::a    a:::::a 
   A:::::A             A:::::A   l::::::lu:::::::::::::::uur:::::r          a::::a    a:::::a 
  A:::::A               A:::::A  l::::::l u:::::::::::::::ur:::::r          a:::::aaaa::::::a 
 A:::::A                 A:::::A l::::::l  uu::::::::uu:::ur:::::r           a::::::::::aa:::a
AAAAAAA                   AAAAAAAllllllll    uuuuuuuu  uuuurrrrrrr            aaaaaaaaaa  aaaa
        `;
        // Remove a primeira linha em branco do template string
        efeitoDigitacao(asciiElement, asciiArt.substring(1), 1);
    });
});

async function iniciarBusca() {
    // Função para carregar os dados do JSON apenas uma vez
    if (dados.length === 0) {
        try {
            let resposta = await fetch("data.json");
            dados = await resposta.json();
        } catch (error) {
            console.error("Erro ao carregar os dados:", error);
            return; // interrompe em caso de erro
        }
    }

    const termoBusca = campoBusca.value.trim().toLowerCase();

    if (termoBusca === "") {
        renderizarCards([]); // Limpa os cards se a busca estiver vazia
        return;
    }

    // 1. Tenta encontrar uma correspondência exata no nome.
    let dadosFiltrados = dados.filter(dado =>
        dado.nome.toLowerCase() === termoBusca
    );

    // 2. Se não encontrou, tenta encontrar um nome que COMECE com o termo pesquisado.
    if (dadosFiltrados.length === 0) {
        dadosFiltrados = dados.filter(dado =>
            dado.nome.toLowerCase().startsWith(termoBusca)
        );
    }

    // 3. Se ainda não encontrou, busca por correspondências parciais no nome ou descrição.
    if (dadosFiltrados.length === 0) {
        dadosFiltrados = dados.filter(dado =>
            dado.nome.toLowerCase().includes(termoBusca) ||
            dado.descricao.toLowerCase().includes(termoBusca)
        );
    }

    // Pega apenas o primeiro resultado, se houver algum
    const umResultado = dadosFiltrados.length > 0 ? [dadosFiltrados[0]] : [];

    renderizarCards(umResultado);
}

function efeitoDigitacao(elemento, texto, velocidade = 20, callback) {
    let i = 0;
    elemento.textContent = ""; // Limpa o texto inicial
    elemento.classList.add("typing-cursor"); // Adiciona o cursor no início
    const intervalo = setInterval(() => {
        if (i < texto.length) {
            elemento.textContent += texto.charAt(i);
            i++;
        } else {
            clearInterval(intervalo);
            elemento.classList.remove("typing-cursor"); // Remove o cursor no final
            if (callback) {
                callback(); // Chama a função de callback quando a digitação termina
            }
        }
    }, velocidade); // Ajuste o valor (em ms) para controlar a velocidade da digitação
}

function renderizarCards(dados){
    cardContainer.innerHTML = "";     // Limpa o container antes de renderizar os novos cards

    if (dados.length === 0 && campoBusca.value.trim() !== "") {
        const mensagemErro = document.createElement("p");
        mensagemErro.classList.add("mensagem-erro");
        mensagemErro.innerHTML = `Operação cancelada devido a restrições existentes no computador. Contate o administrador. <a href="https://github.com/roniosps" target="_blank" rel="noopener noreferrer">Ronio - GITHUB</a>`;
        cardContainer.appendChild(mensagemErro);
        return;
    }

    for (let dado of dados){
        let article = document.createElement("article");
        article.classList.add("card");

        article.innerHTML = `<h2>${dado.nome}</h2><p>${dado.data_criacao}</p><p class="descricao"></p><a href="${dado.link}" target="_blank" rel="noopener noreferrer">Saiba mais</a>`;
        
        const pDescricao = article.querySelector(".descricao");
        efeitoDigitacao(pDescricao, dado.descricao);

        cardContainer.appendChild(article);
    }
}