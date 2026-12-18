const vitrine = document.getElementById("vitrine");
const itensCarrinho = document.getElementById("carrinho");
const botaoFinalizar = document.getElementById("botaoFinalizar");

const chekout = document.getElementById("checkout");
chekout.style.display = "none";

const botaoChekout = document.getElementById("button-cep");
const botaoConfirmar = document.getElementById("button-Confirmar");
const botaoSair = document.getElementById("button-Sair");



let dados;
let temCEP = false;
let valorTotal = 0;

let produtos = [
    {id: 1, nome: "Mouse", preco: 20.50, image: "./imagens/Produto1.jpeg" },
    {id: 2, nome: "Monitor", preco: 100.00, image: "./imagens/Produto2.jpeg" },
    {id: 3, nome: "Placa de video", preco: 225.25, image: "./imagens/Produto3.jpeg" },
    {id: 4, nome: "Teclado", preco: 75.50, image: "./imagens/Produto4.jpeg" },
    {id: 5, nome: "Headset", preco: 90.50, image: "./imagens/Produto5.png" },
    {id: 6, nome: "Microfone", preco: 15.10, image: "./imagens/Produto6.jpg" }];

let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

rederizarProdutos();
renderizarCarrinho();

//Produto
function rederizarProdutos() {
    produtos.forEach(produto => {
        const div = document.createElement('div');
        div.classList.add('cardProduto');

        const imag = document.createElement('img');
        imag.src = produto.image; // Lembre-se de colocar .png ou .jpg no array lá em cima

        const nome = document.createElement('p');
        nome.textContent = produto.nome;

        const preco = document.createElement('p');
        preco.textContent = `R$ ${produto.preco.toFixed(2)}`;

        const botao = document.createElement('button');
        botao.textContent = 'Adicionar ao Carrinho';
        botao.addEventListener('click', () => {
            adicionarCarrinho(produto);
        });

        div.appendChild(imag); // Corrigido de 'img' para 'imag'
        div.appendChild(nome);
        div.appendChild(preco);
        div.appendChild(botao);
        
        vitrine.appendChild(div);
    });
}

//Carrinho

function adicionarCarrinho(produto) {
    // Guarda o item encontrado em uma variável
    const itemExistente = carrinho.find(item => item.produto.id === produto.id);

    if (itemExistente) {
        itemExistente.quantidade += 1;
    } else {
        carrinho.push({produto: produto, quantidade: 1 });
    }

    // Salva e renderiza nos dois casos (seja item novo ou repetido)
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
    renderizarCarrinho();
}//N�o feita

function renderizarCarrinho() {
    itensCarrinho.innerHTML = ''; // 1. Limpa o HTML antigo antes de redesenhar
    valorTotal = 0;

    carrinho.forEach(item => {
        const div = document.createElement('div');
        div.classList.add('cardCarrinho');

        const nome = document.createElement('p');
        // 2. Acessa item.produto.nome e mostra a quantidade
        nome.textContent = `${item.produto.nome} (x${item.quantidade})`;

        const preco = document.createElement('p');
        // 3. Multiplica o preço pela quantidade
        const subtotal = item.produto.preco * item.quantidade;
        preco.textContent = `R$ ${subtotal.toFixed(2)}`;
        valorTotal += subtotal;

        const botao = document.createElement('button');
        botao.textContent = 'Remover';
        // 4. Adiciona o evento 'click' corretamente
        botao.addEventListener('click', () => {
            removerCarrinho(item);
        });

        div.appendChild(nome);
        div.appendChild(preco);
        div.appendChild(botao);
        itensCarrinho.appendChild(div);
    });

    // Atualiza o valor total (mesmo se o carrinho ficar vazio)
    const total1 = document.getElementById('totalPago1');
    const total2 = document.getElementById('totalPago2');
    
    if (total1) total1.textContent = `Total Pago: R$ ${valorTotal}`;
    if (total2) total2.textContent = `Total Pago: R$ ${valorTotal}`;
}

// Alerta

const section = document.getElementById("alarme");
const para = document.getElementById("alarme-p");
const botao = document.getElementById("alarme-botao");

section.style.display = "none";
para.style.display = "none";
botao.style.display = "none";

function alerta(p, classe){
    section.style.display = "block";

    para.style.display = "block";
    botao.style.display = "block";

    para.textContent = p;
    botao.addEventListener("click", () =>{
        section.style.display = "none";
        para.style.display = "none";
        botao.style.display = "none";
    });

    
        section.classList.add(classe);
        botao.classList.add(classe);
    if(classe === "erro"){
        section.classList.remove("info");
        botao.classList.remove("info");
    }
    else if(classe === "info"){
        section.classList.remove("erro");
        botao.classList.remove("erro");
    }
}

//Eventos Botões

botaoFinalizar.addEventListener("click", () => {
    if (carrinho.length > 0) {
        chekout.style.display = "block";
    }//Segue com a compra
    else {
        alerta("O carrinho está vazio. Adicione produtos antes de finalizar a compra.", "erro");
    }//Mensagem de erro
});

botaoChekout.addEventListener("click", async () => {
    const input = document.getElementById("input-cep");
    const endereco = await buscarEndereco(input.value);

    if (endereco != null) {
        document.getElementById("logradouro").textContent = `Rua: ${endereco.logradouro}`;
        document.getElementById("bairro").textContent = `Bairro: ${endereco.bairro}`;
        document.getElementById("cidade").textContent = `Cidade: ${endereco.localidade}`; // ViaCEP usa 'localidade'
        temCEP = true;
    }
    else{
        document.getElementById("logradouro").textContent = "CEP não encontrado";
        document.getElementById("bairro").textContent = "CEP não encontrado";
        document.getElementById("cidade").textContent = "CEP não encontrado";
    }
});


botaoConfirmar.addEventListener("click", () => {
    // Aqui você pode adicionar a lógica para finalizar a compra, como enviar os dados para um servidor ou exibir uma mensagem de sucesso.
    if(carrinho.length === 0) {
        alerta("O carrinho está vazio. Adicione produtos antes de finalizar a compra.", "info");
        return;
    }
    else{
        if (temCEP === true && document.getElementById("input-numero").value !== "") {
            alerta(`Seu pedido no valor de R$: ${valorTotal} será enviado para a 
            ${dados.logradouro}, ${document.getElementById("input-numero").value} • ${dados.localidade}/${dados.uf}`, "info");
            carrinho = [];
            localStorage.removeItem("carrinho");
            renderizarCarrinho();
            temCEP = false;
            document.getElementById("input-cep").value = "";
            document.getElementById("logradouro").textContent = "";
            document.getElementById("bairro").textContent = "";
            document.getElementById("cidade").textContent = "";
            document.getElementById("input-numero").textContent = "";
            chekout.style.display = "none";
        }
        else{
            alerta("Por favor, insira um CEP válido e um número de residência antes de finalizar a compra.", "erro");
        }
    }
});

botaoSair.addEventListener("click", () => {
        chekout.style.display = "none";
    });

//API
async function buscarEndereco(cep) {
    if (cep.length < 8 && cep.length > 9) {
        //Adicionar aqui para exibir mensagem de erro
        alerta("CEP inválido. Certifique-se de que possui 8 dígitos.", "erro");
        return null;
    }
    try {
        const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);

        if (!resposta.ok) {
            throw new Error("Erro ao se comunicar com o servidor.");
        }

        dados = await resposta.json();

        if (dados.erro) {

            alerta("CEP inexistente.", "erro");
            //CEP n�o encontrado
            return null;
        }

        //Encontrou o endere�o
        return dados;
    }
    catch (erro) {
        alerta(`Falha na busca do CEP: ${erro.message}`, "erro");
        return null;
    }
}
