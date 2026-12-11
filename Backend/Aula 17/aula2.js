const busca = require('./aula1'); //(importa outro arquivo)


function buscarPorId(maquinas, id) { //(Criando uma função)
    const encontrada = maquinas.find((m) => m.id === id); //(find(): importa outro arquivo) (m.id === id: verifica se o ID da máquina corresponde ao ID procurado.)
    return encontrada ?? null; //(?? null: retorna null se não encontrar um resultado)
}

const lista = busca.carregarDados(); //(carrega a lista de máquinas)

const busca1 = buscarPorId(lista, 2);
console.log("Busca ID 2:", busca1 ? busca1.nome : "Maquina nao encontrada."); //(? :: verifica se encontrou a máquina e escolhe qual mensagem exibir.)

const busca2 = buscarPorId(lista, 99);
console.log("Buscar ID 99:", busca2 ? busca2.nome: "Maquina nao encontrada.");


// RESUMO

// Esse código serve para buscar máquinas cadastradas no sistema por meio de seu ID. Ele carrega os dados do arquivo aula1 e utiliza a função buscarPorId() para localizar a máquina desejada. O método .find() procura o ID correspondente e, caso não encontre, retorna null.




