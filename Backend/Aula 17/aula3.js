const { carregarDados } = require("./aula1");

function gerarRelatorioStatus(maquinas) {
    console.log("===RELATORIO DO SUPERVISOR ===");

    console.log(`Total de maquinas cadastradas: ${maquinas.length}`)


//Aplicação de Filtro por status

const emManuntencao = maquinas.filter((m) => m.status === "manuntencao")
console.log(`Maquinas em manutencao (${emManuntencao.length})`);
emManuntencao.forEach((m) => console.log (`- ID ${m.id}: ${m.nome}`));

//Por setor
const setorUsinagem = maquinas.filter((m) => m.setor === 'Usinagem');
console.log(`Maquinas no setor de Usinagem: ${setorUsinagem.length}`);

}

//Teste
const lista = carregarDados();
gerarRelatorioStatus(lista);

// RESUMO FEITO DURANTE A EXPLIÇÃO DO PROFESSOR, PARA COMPREENDER MELHOR-----------------------------------------

// Esse código serve para gerar um relatório das máquinas cadastradas no sistema, facilitando o acompanhamento pelo supervisor. Ele carrega os dados do arquivo aula1, conta o total de máquinas cadastradas e utiliza o método .filter() para separar as máquinas que estão em manutenção e as que pertencem ao setor de Usinagem. Depois, utiliza .forEach() para mostrar o ID e o nome de cada máquina em manutenção no terminal.

// Exemplo do dia a dia: imagine um supervisor de uma fábrica que precisa saber quantas máquinas estão cadastradas, quais estão em manutenção e quantas pertencem ao setor de Usinagem. Em vez de verificar máquina por máquina, ele utiliza o relatório para consultar essas informações rapidamente.