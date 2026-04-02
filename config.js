// ===== CONFIGURAÇÃO - Altere aqui seus dados reais =====

const SWEET_FIVE_CONFIG = {
    whatsapp: 'wa.me/559886021121',
    instagram: 'sweetfive',
    
    // Taxa de entrega por bairro
    taxasBairro: [
        { bairro: 'Centro', taxa: 2.00 },
        { bairro: 'Jardins', taxa: 3.00 },
        { bairro: 'Vila Mariana', taxa: 3.50 },
        { bairro: 'Moema', taxa: 4.00 },
        { bairro: 'Pinheiros', taxa: 4.50 },
        { bairro: 'Butantã', taxa: 5.00 },
        { bairro: 'Outros', taxa: 5.00 }
    ],
    
    cupons: {
        'DOCE10': 10,
        'PRIMEIRA': 5,
        'SWEET5': 5
    },
    
    entregadores: [
        { codigo: '10001', nome: 'Safira Amanda' },
        { codigo: '10002', nome: 'emilly yasmim' },
        { codigo: '10003', nome: 'maria luiza' },
        { codigo: '10004', nome: 'Vitoria Beatriz' },
        { codigo: '10005', nome: 'Emilly Jamilly' }

    ]
};