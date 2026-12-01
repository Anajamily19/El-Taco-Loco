
const produtos = [
    {
        id: 1,
        nome: "Tacos al Pastor",
        descricao: "Tortilhas de milho recheadas com carne suína marinada, abacaxi, cebola e coentro.",
        preco: 24.0,
        imagem: "https://images.pexels.com/photos/4958792/pexels-photo-4958792.jpeg",
    },
    {
        id: 2,
        nome: "Burrito Supremo",
        descricao: "Tortilha de trigo recheada com carne desfiada, arroz temperado, feijão e queijo.",
        preco: 32.0,
        imagem: "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg",
    },
    {
        id: 3,
        nome: "Nachos com Guacamole",
        descricao: "Tortilhas crocantes acompanhadas de guacamole fresco, cheddar e pico de gallo.",
        preco: 28.5,
        imagem: "https://images.pexels.com/photos/11083878/pexels-photo-11083878.jpeg",
    },
    {
        id: 4,
        nome: "Quesadilla de Frango",
        descricao: "Tortilha tostada na chapa com frango desfiado, queijo derretido e temperos mexicanos.",
        preco: 26.0,
        imagem: "https://images.pexels.com/photos/5840082/pexels-photo-5840082.jpeg",
    },
    {
        id: 5,
        nome: "Enchiladas Verdes",
        descricao: "Rolinhos de tortilha ao molho verde de tomatillo, queijo gratinado e creme azedo.",
        preco: 34.0,
        imagem: "https://images.pexels.com/photos/2087748/pexels-photo-2087748.jpeg",
    },
    {
        id: 6,
        nome: "Churros com Doce de Leite",
        descricao: "Churros crocantes passados em açúcar e canela com recheio de doce de leite.",
        preco: 16.0,
        imagem: "https://images.pexels.com/photos/372851/pexels-photo-372851.jpeg",
    },
    {
        id: 7,
        nome: "Água de Jamaica",
        descricao: "Bebida refrescante feita com infusão de hibisco gelada e toque cítrico.",
        preco: 12.0,
        imagem: "https://images.pexels.com/photos/616833/pexels-photo-616833.jpeg",
    },
    {
        id: 8,
        nome: "Horchata Tradicional",
        descricao: "Bebida gelada cremosa à base de arroz, baunilha e canela.",
        preco: 14.0,
        imagem: "https://images.pexels.com/photos/1292294/pexels-photo-1292294.jpeg",
    },
];


let carrinho = [];
let produtoSelecionado = null;
let quantidade = 1;


const listaProdutos = document.getElementById("lista-produtos");
const itensCarrinho = document.querySelector("#carrinho .offcanvas-body ul");
const contador = document.getElementById("contador");
const total = document.getElementById("total");
const avisoStorage = document.getElementById("aviso-storage");

const modalImagem = document.getElementById("modal-imagem");
const modalNome = document.getElementById("modal-nome");
const modalDescricao = document.getElementById("modal-descricao");
const modalPreco = document.getElementById("modal-preco");
const modalQtd = document.getElementById("modal-qtd");

const btnAdicionar = document.getElementById("btn-adicionar");
const btnRemover =
    document.getElementById("btn-remover") ||
    document.querySelector("#modalProduto .modal-footer .btn-outline-danger");

const modal = new bootstrap.Modal(
    document.getElementById("modalProduto")
);


function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}


function renderizarProdutos() {
    listaProdutos.innerHTML = "";

    produtos.forEach((produto) => {
        listaProdutos.innerHTML += `
            <div class="col-6 col-md-4 col-lg-3">
                <div class="card card-cafe h-100" onclick="abrirModal(${produto.id})">
                

                    <img
                        class="card-img-top"
                        src="${produto.imagem}"
                        alt="${produto.descricao}"
                    >

                    <div class="card-body">
                        <h5 class="card-title">${produto.nome}</h5>

                        <p class="card-text text-muted small">
                            ${produto.descricao}
                        </p>

                        <div class="d-flex justify-content-between align-items-center">
                            <span class="preco">
                                ${formatarPreco(produto.preco)}
                            </span>

                            <button class="btn-add" type="button">+</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
}


function abrirModal(id) {
    produtoSelecionado = produtos.find((produto) => produto.id === id);

    if (!produtoSelecionado) return;

    quantidade = 1;

    modalImagem.src = produtoSelecionado.imagem;
    modalImagem.alt = produtoSelecionado.nome;
    modalNome.textContent = produtoSelecionado.nome;
    modalDescricao.textContent = produtoSelecionado.descricao;
    modalPreco.textContent = formatarPreco(produtoSelecionado.preco);

    atualizarModal();

    modal.show();
}


function atualizarModal() {
    modalQtd.textContent = quantidade;

    const subtotal = produtoSelecionado.preco * quantidade;

    btnAdicionar.textContent = `Adicionar ${formatarPreco(subtotal)}`;
}


document.getElementById("btn-mais").addEventListener("click", () => {
    quantidade++;
    atualizarModal();
});


document.getElementById("btn-menos").addEventListener("click", () => {
    if (quantidade > 1) {
        quantidade--;
        atualizarModal();
    }
});


btnAdicionar.addEventListener("click", () => {
    if (!produtoSelecionado) return;

    adicionarAoCarrinho(produtoSelecionado, quantidade);

    modal.hide();
});


btnRemover.addEventListener("click", () => {
    if (!produtoSelecionado) return;

    removerDoCarrinho(produtoSelecionado.id);

    modal.hide();
});


function adicionarAoCarrinho(produto, qtd) {
    const item = carrinho.find((item) => item.id === produto.id);

    if (item) {
        item.quantidade += qtd;
    } else {
        carrinho.push({
            id: produto.id,
            nome: produto.nome,
            preco: produto.preco,
            imagem: produto.imagem,
            quantidade: qtd
        });
    }

    atualizarCarrinho();
}


function alterarQuantidade(id, valor) {
    const item = carrinho.find((item) => item.id === id);

    if (!item) return;

    item.quantidade += valor;

    if (item.quantidade <= 0) {
        removerDoCarrinho(id);
    } else {
        atualizarCarrinho();
    }
}


function removerDoCarrinho(id) {
    carrinho = carrinho.filter((item) => item.id !== id);

    atualizarCarrinho();
}


function renderizarCarrinho() {
    itensCarrinho.innerHTML = "";

    if (carrinho.length === 0) {
        itensCarrinho.innerHTML = `
            <li class="text-center text-muted mt-5">
                Seu carrinho está vazio.
            </li>
        `;
    }

    carrinho.forEach((item) => {
        itensCarrinho.innerHTML += `
            <li class="item-carrinho">

                <img src="${item.imagem}" alt="${item.nome}">

                <div class="flex-grow-1">
                    <strong>${item.nome}</strong>

                    <div class="text-muted small">
                        ${formatarPreco(item.preco)}
                    </div>
                </div>

                <div class="quantidade">
                    <button
                        class="btn-qtd"
                        onclick="alterarQuantidade(${item.id}, -1)"
                    >-</button>

                    <span>${item.quantidade}</span>

                    <button
                        class="btn-qtd"
                        onclick="alterarQuantidade(${item.id}, 1)"
                    >+</button>
                </div>

                <button
                    class="btn btn-sm text-danger"
                    onclick="removerDoCarrinho(${item.id})"
                >
                    <i class="bi bi-trash"></i>
                </button>

            </li>
        `;
    });

    
    const valorTotal = carrinho.reduce(
        (soma, item) => soma + item.preco * item.quantidade,
        0
    );

   
    const totalItens = carrinho.reduce(
        (soma, item) => soma + item.quantidade,
        0
    );

    total.textContent = formatarPreco(valorTotal);
    contador.textContent = totalItens;
}


function atualizarCarrinho() {
    renderizarCarrinho();
    salvarCarrinho();
}


document.getElementById("btn-limpar").addEventListener("click", () => {
    carrinho = [];
    atualizarCarrinho();
});


document.getElementById("btn-finalizar").addEventListener("click", () => {
    if (carrinho.length === 0) {
        alert("Adicione algum produto antes de finalizar!");
        return;
    }

    alert("Pedido realizado com sucesso!");

    carrinho = [];
    atualizarCarrinho();
});


async function salvarCarrinho() {
    await fetch("/api/carrinho", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(carrinho)
    })
}


async function carregarCarrinho() {
    try {
        const respota = await fetch("/api/carrinho")
        carrinho = await respota.json()
        avisoStorage.textContent = "Salvando no SQLite (mexicano.db)"
    } catch (erro) {
        console.error("Erro ao carregar o carrinho", erro)
    }
}

carregarCarrinho().then(renderizarCarrinho)
renderizarProdutos();