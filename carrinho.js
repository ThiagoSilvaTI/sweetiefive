// ===== Carrinho e Checkout - Sweet Five =====



const taxasBairro = CONFIG.taxasBairro || [];
const cupons = CONFIG.cupons || {};
const entregadores = CONFIG.entregadores || [{ codigo: '10001', nome: 'Entregador' }];

// Preencher tabela de taxas e select de bairro
function initTaxaBairro() {
    const tbody = document.getElementById('taxaTableBody');
    const select = document.getElementById('checkoutBairro');

    if (tbody) {
        tbody.innerHTML = taxasBairro.map(t => `
            <tr><td>${t.bairro}</td><td>${formatarMoeda(t.taxa)}</td></tr>
        `).join('');
    }

    if (select) {
        select.innerHTML = '<option value="">Selecione seu bairro</option>' +
            taxasBairro.map(t => `<option value="${t.bairro}" data-taxa="${t.taxa}">${t.bairro} - ${formatarMoeda(t.taxa)}</option>`).join('');
    }
}

function getTaxaBairro(bairro) {
    const t = taxasBairro.find(x => x.bairro === bairro);
    return t ? t.taxa : 5;
}

function gerarCodigo5Digitos() {
    return String(Math.floor(10000 + Math.random() * 90000));
}

function getEntregadorAleatorio() {
    return entregadores[Math.floor(Math.random() * entregadores.length)];
}

// Máscara CPF
document.getElementById('checkoutCpf')?.addEventListener('input', function(e) {
    let v = e.target.value.replace(/\D/g, '');
    v = v.replace(/(\d{3})(\d)/, '$1.$2');
    v = v.replace(/(\d{3})(\d)/, '$1.$2');
    v = v.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    e.target.value = v;
});

// Cupom
let descontoCupom = 0;
document.getElementById('checkoutCupom')?.addEventListener('blur', function() {
    const codigo = this.value.trim().toUpperCase();
    const msg = document.getElementById('cupomMsg');
    if (!codigo) {
        descontoCupom = 0;
        if (msg) msg.textContent = '';
        atualizarValorTotal();
        return;
    }
    if (cupons[codigo]) {
        descontoCupom = cupons[codigo];
        if (msg) { msg.textContent = `Desconto de ${formatarMoeda(descontoCupom)} aplicado!`; msg.className = 'cupom-msg cupom-ok'; }
    } else {
        descontoCupom = 0;
        if (msg) { msg.textContent = 'Cupom inválido'; msg.className = 'cupom-msg cupom-erro'; }
    }
    atualizarValorTotal();
});

// Atualizar valor total ao mudar bairro
document.getElementById('checkoutBairro')?.addEventListener('change', atualizarValorTotal);

function atualizarValorTotal() {
    const subtotal = carrinho.reduce((acc, item) => acc + item.preco * item.quantidade, 0);
    const bairro = document.getElementById('checkoutBairro')?.value;
    const taxaEntrega = bairro ? getTaxaBairro(bairro) : 0;
    const total = Math.max(0, subtotal + taxaEntrega - descontoCupom);

    const el = document.getElementById('valorTotalDisplay');
    if (el) el.textContent = formatarMoeda(total);
}

function renderCarrinho() {
    const container = document.getElementById('cartItems');
    const totalEl = document.getElementById('cartTotal');

    if (!container) return;

    if (carrinho.length === 0) {
        container.innerHTML = '<p class="cart-empty" id="cartEmpty">Seu carrinho está vazio. <a href="cardapio.html">Adicione doces!</a></p>';
        atualizarValorTotal();
        return;
    }

    container.innerHTML = carrinho.map(item => `
        <div class="cart-item" data-id="${item.id}">
            <div class="cart-item-info">
                <h4>${item.nome}</h4>
                <p>${formatarMoeda(item.preco)} cada</p>
            </div>
            <div class="cart-item-quantity">
                <button class="quantity-btn" data-action="minus" data-id="${item.id}">−</button>
                <span class="quantity-value">${item.quantidade}</span>
                <button class="quantity-btn" data-action="plus" data-id="${item.id}">+</button>
                <button class="cart-item-remove" data-id="${item.id}" title="Remover">🗑️</button>
            </div>
        </div>
    `).join('');

    container.querySelectorAll('.quantity-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.dataset.id);
            alterarQuantidade(id, btn.dataset.action === 'plus' ? 1 : -1);
        });
    });

    container.querySelectorAll('.cart-item-remove').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = carrinho.find(c => c.id === parseInt(btn.dataset.id));
            if (item) alterarQuantidade(item.id, -item.quantidade);
        });
    });

    atualizarValorTotal();
}

function alterarQuantidade(id, delta) {
    const doce = doces.find(d => d.id === id);
    if (!doce) return;

    let item = carrinho.find(c => c.id === id);
    const qtdAtual = item?.quantidade || 0;
    const novaQtd = Math.max(0, qtdAtual + delta);

    if (novaQtd === 0) {
        carrinho = carrinho.filter(c => c.id !== id);
    } else {
        if (item) item.quantidade = novaQtd;
        else carrinho.push({ ...doce, quantidade: novaQtd });
    }

    salvarCarrinho();
    renderCarrinho();
}

// Finalizar pedido
document.getElementById('checkoutForm')?.addEventListener('submit', (e) => {
    e.preventDefault();

    if (carrinho.length === 0) {
        alert('Adicione itens ao carrinho antes de finalizar!');
        return;
    }

    const nome = document.getElementById('checkoutNome').value.trim();
    const email = document.getElementById('checkoutEmail').value.trim();
    const cpf = document.getElementById('checkoutCpf').value.trim();
    const endereco = document.getElementById('checkoutEndereco').value.trim();
    const bairro = document.getElementById('checkoutBairro').value;
    const cupom = document.getElementById('checkoutCupom').value.trim().toUpperCase();

    const subtotal = carrinho.reduce((acc, item) => acc + item.preco * item.quantidade, 0);
    const taxaEntrega = getTaxaBairro(bairro);
    const desconto = cupons[cupom] || 0;
    const valorTotal = Math.max(0, subtotal + taxaEntrega - desconto);

    const codigoPedido = gerarCodigo5Digitos();
    const entregador = getEntregadorAleatorio();

    const itens = carrinho.map(item => 
        `• ${item.nome} x ${item.quantidade} = ${formatarMoeda(item.preco * item.quantidade)}`
    ).join('\n');

    const texto = `*PEDIDO SWEET FIVE* 
Código: ${codigoPedido}
Entregador: ${entregador.nome} (${entregador.codigo})

*Dados do cliente:*
Nome: ${nome}
E-mail: ${email}
CPF: ${cpf}
Endereço: ${endereco}
Bairro: ${bairro}
${cupom ? `Cupom: ${cupom} (-${formatarMoeda(desconto)})` : ''}

*Itens:*
${itens}

Subtotal: ${formatarMoeda(subtotal)}
Taxa de entrega: ${formatarMoeda(taxaEntrega)}
*VALOR TOTAL: ${formatarMoeda(valorTotal)}*`;

    const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(texto)}`;
    window.open(url, '_blank');

    // Mostrar código e entregador na tela
    document.getElementById('orderCode').textContent = codigoPedido;
    document.getElementById('entregadorNome').textContent = `${entregador.nome} (${entregador.codigo})`;

    // Mensagem de confirmação
    alert(`Pedido enviado! Código: ${codigoPedido}\nEntregador: ${entregador.nome} (${entregador.codigo})\n\nAcesse o WhatsApp para concluir.`);
});

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    initTaxaBairro();
    renderCarrinho();
});
