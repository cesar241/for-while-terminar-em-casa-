let produtos = [];
let precos = [];
let posicao = 0;
//sistema de cadrastro de produtos
function cadastrar() {
    let nome = document.getElementById("nomeProduto").value;
    let preco = document.getElementById("precoProduto").value;
    produtos.push(nome);
    precos.push(preco);
    
    if(posicao == "" && preco == ""){
        document.getElementById("mensagem").innerText = "Por favor, preencha todos os campos!";
         document.getElementById("mensagem").style.color = "red";
    }
    else {document.getElementById("mensagem").innerText = "Produto cadastrado com sucesso!";
          document.getElementById("mensagem").style.color = "green";
    }
}
//sistemas para mostrar os produtos cadrastrados
function mostrarProdutos() {
    let local = document.getElementById("listaa");
    
    local.innerHTML = ""; 
    local.style.color = "white";


    if(produtos == "" && precos == "") {
        local.innerText = "Nenhum produto cadastrado!";
        local.style.color = "red";
    } else {
        for(let pos = 0; pos < produtos.length; pos++) {
  
            if(produtos[pos].trim() !== "" && precos[pos].trim() !== "") {
                let texto = document.createElement("li");
                texto.innerText = "Produto: " + produtos[pos] + " - Preço: R$" + precos[pos];
                local.appendChild(texto);
            }
        }
    }
}
//caixa de produtos
function caixadeprodutos() {
     let nome = document.getElementById("nomeProduto2").value;
    let preco = document.getElementById("precoProduto2").value;
    produtos.push(nome);
    precos.push(preco);
    
    if(posicao == "" && preco == ""){
        document.getElementById("mensagem2").innerText = "Por favor, preencha todos os campos!";
         document.getElementById("mensagem2").style.color = "red";
    }
    else {document.getElementById("mensagem2").innerText = "Produto cadastrado com sucesso!";
          document.getElementById("mensagem2").style.color = "green";
    }
    for(let pos = 0; pos < produtos.length; pos++) {
        if(produtos[pos].trim() !== "" && precos[pos].trim() !== "") {
            let local = document.getElementById("listaa2");
            let texto = document.createElement("li");
            texto.innerText = "Produto: " + produtos[pos] + " - Preço: R$" + precos[pos];
            local.appendChild(texto);
        }
    }
}