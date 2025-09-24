let saudacao: string = 'Hello World'
let variavelNumero: number = 10
let maiorQue18: boolean = false
let nomes: string[] = ['João', 'Ana', 'Pedro']

enum Sexo {
    Masculino,
    Feminino
}
let sexo: Sexo = Sexo.Masculino

function calcularAreaQuadrado(base: number, altura: number): number {
    return base * altura
}

type Carro = {
    modelo: string,
    potenciaCV: number,
    velocidadeMaxima: number
}

let fusca: Carro = {
    modelo: 'Fuscão Preto',
    potenciaCV: 160,
    velocidadeMaxima: 200
}

type Juscelino = 'Juscelino' | 'João'

let nome: Juscelino = 'João'



console.log(saudacao)