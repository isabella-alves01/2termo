const busca = require('./aula1');


function buscarPorId(maquinas, id) {
    const encontrada = maquinas.find((m) => m.id === id);
    return encontrada ?? null;
}

const lista = busca.carregarDados();

const busca1 = buscarPorId(lista, 2);
console.log("Busca ID 2:", busca1 ? busca1.nome : "Maquina nao encontrada.");

const busca2 = buscarPorId(lista, 99);
console.log("Buscar ID 99:", busca2 ? busca2.nome: "Maquina nao encontrada.");


// RESUMO FEITO DURANTE A EXPLIÇÃO DO PROFESSOR, PARA COMPREENDER MELHOR-----------------------------------------

// Esse código serve para buscar máquinas cadastradas no sistema por meio de seu ID. Ele carrega os dados do arquivo aula1 e utiliza a função buscarPorId() para localizar a máquina desejada. O método .find() procura o ID correspondente e, caso não encontre, retorna null.

// Exemplo do dia a dia: em uma empresa, um funcionário informa o número de identificação de uma máquina e o sistema procura automaticamente seu cadastro, mostrando o nome caso ela exista ou avisando que não foi encontrada.

// - require(): importa outro arquivo JavaScript.
// - function: cria uma função.
// - .find(): procura um elemento dentro de uma lista.
// - m.id === id: verifica se o ID da máquina corresponde ao ID procurado.
// - ?? null: retorna null se não encontrar um resultado.
// - carregarDados(): carrega a lista de máquinas.
// - console.log(): mostra o resultado no terminal.
// - ? :: verifica se encontrou a máquina e escolhe qual mensagem exibir.