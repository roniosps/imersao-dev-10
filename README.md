# Base de Conhecimento Dev: Guia Rápido de Tecnologias - Alura Imersão Dev Google Gemini

[Status](https://img.shields.io/badge/Status-Concluído%20(MVP)-brightgreen)
[Tecnologia Principal](https://img.shields.io/badge/Tecnologia-JS%20Puro%20%2B%20CSS-yellow)

## Sobre o Projeto

Este projeto é uma ferramenta simples e funcional que permite que você **busque e encontre informações rapidamente** sobre várias tecnologias usadas em programação, como linguagens, frameworks e bancos de dados.

A ideia é que você tenha um **catálogo fácil de usar** para consulta. Ele foi construído usando apenas as tecnologias básicas da web: HTML, CSS, JavaScript e utilizando o Google Gemini.

Alura Imersão Dev Google Gemini com:

- Ahirton Lopes - 
Professor de MBA, PSE e Pós-Tech na FIAP e Alura

- Guilherme Lima - 
Tech Educator e Professor na Alura e na USP

- Mônica Hillman - 
Gerente de Comunidades na Magalu Cloud e instrutora de Front-end na Alura.

## Funcionalidades

Este catálogo tem os seguintes recursos principais:

1.  **Busca Rápida:** Você pode digitar o nome de uma tecnologia (como "React" ou "Docker") ou parte da descrição no campo de busca. Os resultados aparecem na hora.
2.  **Design Adaptável:** A página funciona bem e se ajusta automaticamente, seja você usando um computador, um tablet ou um celular.
3.  **Dados Organizados:** Todas as informações das tecnologias estão guardadas em um arquivo chamado `data.json`, o que facilita a leitura e a inclusão de novas informações.

## Tecnologias Utilizadas

Usamos apenas as ferramentas essenciais para construir este projeto:

* HTML5 (Para a estrutura da página)
* CSS3 (Para o visual e o estilo)
* JavaScript (Para fazer a busca e carregar os dados)
* JSON (O arquivo que guarda as informações das tecnologias)

## Como Usar o Projeto (Passo a Passo)

Para abrir e usar esta Base de Conhecimento em seu próprio computador:

1.  **Baixar o Código (Clonar o Repositório):**
    Abra seu terminal ou prompt de comando e use este código para copiar o projeto:
    
    ```bash
    git clone https://github.com/roniosps/imersao-dev-10/tree/main
    cd nome-do-projeto
    ```
    
2.  **Abrir no Navegador:**
    Como este é um projeto de frontend puro, você não precisa de um servidor. Apenas encontre o arquivo **`index.html`** na pasta que você baixou e clique duas vezes nele. Ele abrirá diretamente no seu navegador.

## Entendendo os Arquivos

Aqui está a função de cada arquivo principal, para você entender como o código está organizado:

| Arquivo | O Que Ele Faz |
| :--- | :--- |
| `index.html` | É o esqueleto da página: onde estão o campo de busca e o lugar onde os cards de tecnologia aparecem. |
| `style.css` | Define as cores, fontes e o layout da página. Ele garante que o visual fique agradável. |
| `script.js` | É a parte inteligente. Ele lê o arquivo de dados, faz a busca quando você digita e cria os cards na tela. |
| `data.json` | O banco de dados do projeto. Ele contém o nome, descrição, data e link de cada tecnologia. |

## Licença

Este projeto é de código aberto e está sob a licença MIT.
