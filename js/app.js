let valorTotal = 0;
document.getElementById('lista-produtos').innerHTML = '';
document.getElementById('valor-total').innerHTML = `R$ 0,00`;


function adicionar() {
    let produto = document.getElementById('produto').value;
    let quantidade = document.getElementById('quantidade').value;
    let nomeProduto = produto.split('-')[0];
    let valorUnitario = produto.split('R$')[1];
    let preco = parseInt(valorUnitario);
    let qtd = parseInt(quantidade);
    let subtotal = qtd * preco;
    let carrinho = document.getElementById('lista-produtos');

    carrinho.innerHTML += `<section class="carrinho__produtos__produto">
          <span class="texto-azul">${qtd}x</span> ${nomeProduto} <span class="texto-azul">R$${subtotal}</span>
        </section>`;

    valorTotal = valorTotal + subtotal;
    let campoTotal = document.getElementById('valor-total');
    campoTotal.textContent = `R$${valorTotal}`;

    document.getElementById('quantidade').value = '';

}



function limpar() {
    valorTotal = 0;
    document.getElementById('lista-produtos').innerHTML = '';
    document.getElementById('valor-total').textContent = `R$${valorTotal}`;
}