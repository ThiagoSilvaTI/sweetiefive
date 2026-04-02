// ===== Cardápio - Sweet Five =====

// Verificar se administrador está logado
const adminLogado = localStorage.getItem("adminLogado") === "true";

// Próximo ID automático
let proximoId = Math.max(...doces.map(d => d.id), 0) + 1;

// ===============================
// ABRIR / FECHAR PAINEL ADMIN
// ===============================
document.getElementById('adminToggle')?.addEventListener('click', () => {
    if (!adminLogado) {
        alert("Apenas administradores podem acessar o painel.");
        return;
    }
    document.getElementById('adminPanel')?.classList.toggle('active');
});

document.getElementById('closeAdmin')?.addEventListener('click', () => {
    document.getElementById('adminPanel')?.classList.remove('active');
});

// ===============================
// ADICIONAR DOCE
// ===============================
document.getElementById('adminForm')?.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!adminLogado) {
        alert("Apenas administradores podem adicionar produtos.");
        return;
    }

    const nome = document.getElementById('doceNome').value.trim();
    const descricao = document.getElementById('doceDescricao').value.trim();
    const preco = parseFloat(document.getElementById('docePreco').value);
    const imagem = document.getElementById('doceImagem').value.trim();

    if (!nome || preco <= 0) return;

    doces.push({
        id: proximoId++,
        nome,
        descricao,
        preco,
        imagem: imagem || 'https://images.unsplash.com/photo-1556909212-d5b604d0c90d?w=400'
    });

    salvarDoces();
    renderDoces();

    e.target.reset();
});

// ===============================
// ALTERAR QUANTIDADE NO CARRINHO
// ===============================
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
    renderDoces();
}

// ===============================
// REMOVER DOCE (ADMIN)
// ===============================
function removerDoce(id) {
    if (!adminLogado) {
        alert("Apenas administradores podem remover produtos.");
        return;
    }

    if (!confirm("Remover este item do cardápio?")) return;

    doces = doces.filter(d => d.id !== id);

    salvarDoces();
    renderDoces();
}

// ===============================
// ALTERAR FOTO (ADMIN)
// ===============================
function alterarImagem(id) {
    if (!adminLogado) {
        alert("Apenas administradores podem alterar imagens.");
        return;
    }

    const novaImagem = prompt("Cole o link da nova imagem:");
    if (!novaImagem) return;

    const doce = doces.find(d => d.id === id);
    if (doce) {
        doce.imagem = novaImagem;
        salvarDoces();
        renderDoces();
    }
}

// ===============================
// RENDERIZAR DOCES
// ===============================
function renderDoces() {
    const grid = document.getElementById('docesGrid');
    if (!grid) return;

    grid.innerHTML = doces.map(doce => `
        <article class="doce-card" data-id="${doce.id}">
            <img class="doce-imagem"
                 src="${doce.imagem}"
                 alt="${doce.nome}"
                 onerror="this.src='https://images.unsplash.com/photo-1556909212-d5b604d0c90d?w=400'">

            <div class="doce-info">
                <h3 class="doce-nome">${doce.nome}</h3>
                <p class="doce-descricao">${doce.descricao || ''}</p>
                <p class="doce-preco">${formatarMoeda(doce.preco)}</p>

                <div class="doce-actions">
                    <div class="quantity-control">
                        <button class="quantity-btn" data-action="minus" data-id="${doce.id}">−</button>
                        <span class="quantity-value" data-id="${doce.id}">0</span>
                        <button class="quantity-btn" data-action="plus" data-id="${doce.id}">+</button>
                    </div>
                    <button class="btn btn-primary btn-add-cart" data-id="${doce.id}">
                        Adicionar
                    </button>
                </div>

                ${adminLogado ? `
                <div class="admin-actions">
                    <button class="btn-edit-img" data-id="${doce.id}">Mudar Foto</button>
                    <button class="btn-remove-doce" data-id="${doce.id}">Remover</button>
                </div>` : ''}
            </div>
        </article>
    `).join('');

    // Atualizar quantidade
    doces.forEach(doce => {
        const qtd = carrinho.find(c => c.id === doce.id)?.quantidade || 0;
        const span = grid.querySelector(`.quantity-value[data-id="${doce.id}"]`);
        if (span) span.textContent = qtd;
    });

    // BOTÕES + -
    grid.querySelectorAll('.quantity-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.dataset.id);
            alterarQuantidade(id, btn.dataset.action === 'plus' ? 1 : -1);
        });
    });

    // BOTÃO ADICIONAR
    grid.querySelectorAll('.btn-add-cart').forEach(btn => {
        btn.addEventListener('click', () => alterarQuantidade(parseInt(btn.dataset.id), 1));
    });

    // BOTÃO REMOVER (ADMIN)
    if (adminLogado) {
        grid.querySelectorAll('.btn-remove-doce').forEach(btn => {
            btn.addEventListener('click', () => removerDoce(parseInt(btn.dataset.id)));
        });

        // BOTÃO MUDAR FOTO (ADMIN)
        grid.querySelectorAll('.btn-edit-img').forEach(btn => {
            btn.addEventListener('click', () => alterarImagem(parseInt(btn.dataset.id)));
        });
    }
}

// ===============================
// INICIAR CARDÁPIO
// ===============================
document.addEventListener('DOMContentLoaded', renderDoces);