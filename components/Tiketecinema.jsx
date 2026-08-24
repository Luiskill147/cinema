import React from "react"; 

//Lista

const tickets=[
    {inteira = 44.00},
    {meia = 22.00}

];
const filmes=[
    {id:1, nome: "Homem-aranha virou clt", preco: {inteira}, disponivel: true, quantidade: 0},
    {id:2, nome: "Vingadores-Guerra finita", preco: {inteira}, disponivel: true, quantidade: 0},
    {id:3, nome: "Sonic VS Mario", preco:{inteira}, disponivel: true, quantidade: 0},
    {id:4, nome: "Reino Dos Macacos", preco:{inteira}, disponivel: true, quantidade:0},
];

//Pedidos
const Pedidos = () => {
    const[tickets, setItems] = useState(filmes);
    const[status, setStatus] = useState("");
    const[enviar, setEnviar] = useState(false);
};

const taxadeLimpeza = 8.00;


const alterarqUantidade = (id, valor) => {
    setItems(prev =>
        prev.map(tickets =>
            tickets.id === id ?{ ...tickets, quantidade: Math.max(0, quantidade + valor) } : tickets
        )    

    )
}

const filmesEmcartaz = tickets.filter(tickets => tickets.disponivel);
const carrinho = tickets.filter (tickets => tickets.quantidade);


const subtotal = carrinho.reduce((ac, item) => ac = tickets.preco * item.quantidade, 0);
const total = subtotal > 0 ? subtotal + taxadeLimpeza : 0;





