// Declaração de variáveis
let nome = "João"
let idade = 20

// Uso de Template Strings = São strings que permitem expressões embutidas
let mensagem = `Meu nome é ${nome} e minha idade é ${idade}`

// Estrutura de fluxo condicional
if(idade >= 18){
  alert("Você é maior de idade")
} else {
  alert("Você é menor de idade")
}

// Estrutura de fluxo condicional
switch(nome){
  case "Elemar":
    console.log("Seu nome é Elemar")
    break
  case "Guilherme":
    console.log("Seu nome é Guilherme")
    break
  default:
    console.log("Seu nome não está na lista")
}

// Mensagem normal no console
console.log(mensagem)

// Mensagem de erro no console
console.error("Erro na minha aplicação")

// Mensagem de alerta no console
console.warn("Mensagem de alerta")