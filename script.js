/*
Pendentes(Ao redor da linha de referência)

Linha: 135
Linha: 149
*/

const vitrine = document.getElementById("vitrine");
const itensCarrinho = document.getElementById("carrinho");
const botaoFinalizar = document.getElementById("botaoFinalizar");

const chekout = document.getElementById("checkout");
chekout.style.display = "none";

const botaoChekout = document.getElementById("button-cep");

const botaoConfirmar = document.getElementById("button-Confirmar");


const valorTotal = 0;
let produtos = [
    {id: 1, nome: "Mouse", preco: 60.50, image: "./imagens/Produto1" },
    {id: 2, nome: "Mouse", preco: 60.50, image: "./imagens/Produto2" },
    {id: 3, nome: "Mouse", preco: 60.50, image: "./imagens/Produto3" },
    {id: 4, nome: "Mouse", preco: 60.50, image: "./imagens/Produto4" },
    {id: 5, nome: "Mouse", preco: 60.50, image: "./imagens/Produto5" },
    {id: 6, nome: "Mouse", preco: 60.50, image: "./imagens/Produto6" }];
let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

function rederizarProdutos() {

    produtos.forEach(produto => {
        const div = document.createElement("div");
        div.id = "cardProduto";

        const imag = document.createElement("img");
        imag.src = produto.image;

        const nome = document.createElement("p");
        nome.textContent = produto.nome;

        const preco = document.createElement("p");
        preco.textContent = produto.preco;

        const botao = document.createElement("button");
        botao.textContent = "Adicionar ao Carrinho"

        botao.addEventListener((event) => {
            adicionarCarrinho(produto);
        })

        div.appendChild(img);
        div.appendChild(nome);
        div.appendChild(preco);
        div.appendChild(botao);

        vitrine.appendChild(div);
    });
}

function adicionarCarrinho(produto) {
    carrinho.forEach(item => {
        if (item.produto.id = produto.id) {
            item.quantidade += item.quantidade + 1;
            return;
        }
    });
    carrinho.push(
        { id: "carrinho", produto: produto, quantidade: 1 });
    JSON.stringify({ id: "carrinho", produto: produto, quantidade: 1 });

    localStorage.setItem("carrinho", JSON.stringify(carrinho));
    renderizarCarrinho();

}

function removerCarrinho(itemEx) {
    carrinho.forEach(item => {
        if (item === itemEx) {
            if (item.quantidade > 1) {
                item.quantidade = item.quantidade - 1;
            }
            else {
                carrinho.splice(carrinho.indexOf(item), 1);
            }
        }
    });
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
}//Não feita
function rederizarCarrinho() {

    valorTotal = 0;
    carrinho.forEach(item => {
        const div = document.createElement("div");
        div.id = "cardCarrinho"

        const nome = document.createElement("p");
        nome.textContent = item.nome;

        const preco = document.createElement("p");
        preco.textContent = item.preco;
        valorTotal += item.preco;

        const botao = document.createElement("button");
        botao.textContent = "Remover"

        botao.addEventListener((event) => {
            removerCarrinho(item);
        })

        div.appendChild(nome);
        div.appendChild(preco);
        div.appendChild(botao);
        const total = document.getElementById("totalPago1");
        total.textContent = `Valor total: ${valorTotal}R$`;

        itensCarrinho.appendChild(div);
    });
}

botaoFinalizar.addEventListener(() => {
    if (carrinho.lenght > 0) {
        chekout.style.display = "block";
    }//Segue com a compra
    else {

    }//Mensagem de erro
});

botaoChekout.addEventListener(() => {
    const input = document.getElementById("input-cep");
    const endereco = buscarEndereco(input.value);

    if (endereco != null) {
        document.getElementById("logradouro").textContent = endereco.logradouro;
        document.getElementById("bairro").textContent = endereco.bairro;
        document.getElementById("cidade").textContent = endereco.cidade;
    }
});

async function buscarEndereco(cep) {
    if (cep !== 8) {
        //Adicionar aqui para exibir mensagem de erro
        return null;
    }
    try {
        const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);

        if (!resposta.ok) {
            throw new Error("Erro ao se comunicar com o servidor.");
        }

        const dados = await resposta.json();

        if (dados.Error) {

            //CEP não encontrado
            return null;
        }

        //Encontrou o endereço
        return dados;
    }
    catch (erro) {
        console.error("Falha na busca do CEP:", erro.message);
        return null;
    }
}
