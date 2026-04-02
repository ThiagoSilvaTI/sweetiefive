// ===== Sweet Five - Funções Compartilhadas =====

let doces = JSON.parse(localStorage.getItem('sweetFive_doces')) || [
    { id: 1, nome: 'Brigadeiro Gourmet', descricao: 'Brigadeiro tradicional com cacau premium', preco: 3.50, imagem: 'https://i.pinimg.com/originals/fc/fd/f4/fcfdf4455b66ca173fb1455214168c13.jpg' },
    { id: 2, nome: 'Beijinho', descricao: 'Delícia de coco com leite condensado', preco: 3.00, imagem: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400' },
    { id: 3, nome: 'Cupcake de Morango', descricao: 'Massa fofinha com cobertura de morango', preco: 8.00, imagem: 'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=400' }
];

let carrinho = JSON.parse(localStorage.getItem('sweetFive_carrinho')) || [];

const CONFIG = typeof SWEET_FIVE_CONFIG !== 'undefined' ? SWEET_FIVE_CONFIG : {
    whatsapp: 'wa.me/559886021121',
    instagram: 'sweetfive',
    taxasBairro: [
        { bairro: 'Centro', taxa: 2.00 },
        { bairro: 'Jardins', taxa: 3.00 },
        { bairro: 'Vila Mariana', taxa: 3.50 },
        { bairro: 'Moema', taxa: 4.00 },
        { bairro: 'Pinheiros', taxa: 4.50 },
        { bairro: 'Butantã', taxa: 5.00 },
        { bairro: 'Outros', taxa: 5.00 }
    ],
    cupons: { 'DOCE10': 10, 'PRIMEIRA': 5, 'SWEET5': 5 },
    entregadores: [
       { codigo: '10001', nome: 'Safira Amanda' },
        { codigo: '10002', nome: 'emilly yasmim' },
        { codigo: '10003', nome: 'maria luiza' },
        { codigo: '10004', nome: 'Vitoria Beatriz' },
        { codigo: '10005', nome: 'Emilly Jamilly' }


    ]
}; 

function salvarDoces() {
    localStorage.setItem('sweetFive_doces', JSON.stringify(doces));
}

function salvarCarrinho() {
    localStorage.setItem('sweetFive_carrinho', JSON.stringify(carrinho));
    atualizarBadgeCarrinho();
}

function atualizarBadgeCarrinho() {
    const badge = document.getElementById('cartBadge');
    if (badge) badge.textContent = carrinho.reduce((acc, item) => acc + item.quantidade, 0);
}

function formatarMoeda(valor) {
    return 'R$ ' + valor.toFixed(2).replace('.', ',');
}

// Menu mobile
document.getElementById('menuToggle')?.addEventListener('click', () => {
    document.querySelector('.nav')?.classList.toggle('active');
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => document.querySelector('.nav')?.classList.remove('active'));
});

// Atualizar badge ao carregar
document.addEventListener('DOMContentLoaded', atualizarBadgeCarrinho);
