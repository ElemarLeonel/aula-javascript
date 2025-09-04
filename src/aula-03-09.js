// CONST
// Não altera o valor da variável

// const nome2 = "Lucas";
// nome2 = "Pedro";
// console.log(nome2);

// LET
// Altera o valor da variável
let nome3 = "Marcos";
nome3 = "Joaquim";
console.log(nome3);

// Objetos

let pessoa = {
    nome: "João",
    idade: 20
}

// Objeto: Variável que armazena um conjunto de dados com as propriedades com seus respectivos valores
// Chaves: {}
let nav = {
    nome: "<nav>",
    descricao: "Menu de navegação"
}
console.log(nav.descricao);

// Array: armazenar dados de diferentes tipos em uma mesma variável.
// A posição do array sempre inicia em 0
// Colchetes: []
const frutas = [
    "banana", 
    "maca", 
    "pera", 
    "pessego", 
    "melancia", 
    "abacaxi", 
    "laranja",
    "mamão",
];

// Push: Método para adicionar uma nova fruta no array
frutas.push("uva");

for (let i = 0; i < frutas.length; i++) {
    console.log(frutas[i]);
}

// Verificar se existe a fruta banana
// Includes é um método para verificar se existe um valor (string ou number) dentro de um array
if(frutas.includes("banana")) {
    console.log("Existe a fruta");
} else { 
    console.log("Não existe a fruta");
}
console.log(frutas[1]);

// Array de objetos
const pessoas = [
    {
        nome: "Guilherme",
        idade: 20
    },
    {
        nome: "Ana",
        idade: 25,   
    },
    {
        nome: "Lucas",
        idade: 20,   
    }
];

pessoas.push({
    nome: "Gabriel",
    idade: 30
})

console.log(pessoas);
