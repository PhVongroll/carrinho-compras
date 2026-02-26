let valorTotal = 0;
limpar();

function adicionar() {
    let produto = document.getElementById('produto').value;
    let quantidade = document.getElementById('quantidade').value;
    let nomeProduto = produto.split('-')[0];
    let valorUnitario = produto.split('R$')[1];
    let preco = parseInt(valorUnitario);
    let qtd = parseInt(quantidade);
    let subtotal = qtd * preco;
    let carrinho = document.getElementById('lista-produtos');

    if (quantidade >= 1) {

        carrinho.innerHTML += `<section class="carrinho__produtos__produto">
          <span class="texto-azul">${qtd}x</span> ${nomeProduto} <span class="texto-azul">R$${subtotal}</span>
        </section>`;

        valorTotal = valorTotal + subtotal;
        let campoTotal = document.getElementById('valor-total');
        campoTotal.textContent = `R$${valorTotal}`;

        document.getElementById('quantidade').value = '';
    } else {
        alert('Quantidade deve ser maior que 0');
    }

}

function limpar() {
    valorTotal = 0;
    document.getElementById('lista-produtos').innerHTML = '';
    document.getElementById('valor-total').textContent = `R$ 0,00`;
}