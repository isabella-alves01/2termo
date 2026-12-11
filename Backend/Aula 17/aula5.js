const { carregarDados } = require("./aula1"); 
const { salvarDados } = require("./aula4"); 

function adicionarMaquinaComValidacao(novaMaquina) {
    const maquinas = carregarDados();

    const idJaExiste = maquinas.some((m) => m.id === novaMaquina.id);

    if (idJaExiste) {
        console.error(`[Erro] Operacao cancelada. Ja existe maquina com ID ${novaMaquina.id}`);
        return false;
    }

    maquinas.push(novaMaquina);
    salvarDados(maquinas);
    console.log(`[SUCESSO] Maquina ${novaMaquina.nome} adicionada com sucesso!`);
    return true;
}

adicionarMaquinaComValidacao({id: 1, nome: "Torno", setor: "Usinagem", status: "operacional"}); // Deve falhar
adicionarMaquinaComValidacao({id: 5, nome: "Guilhotina", setor: "Corte", status: "operacional"}); // Deve salvar



// RESUMO FEITO DURANTE A EXPLIÇÃO DO PROFESSOR, PARA COMPREENDER MELHOR-----------------------------------------

// Esse código serve para adicionar novas máquinas ao sistema, verificando se o ID já está cadastrado para evitar duplicações. Primeiro, ele carrega as máquinas existentes e utiliza o método .some() para verificar se já existe alguma máquina com o mesmo ID. Se o ID estiver repetido, a operação é cancelada e aparece uma mensagem de erro. Caso não exista, o método .push() adiciona a nova máquina à lista e a função salvarDados() grava as informações no arquivo JSON.

// Exemplo do dia a dia: imagine que um funcionário queira cadastrar uma nova máquina em uma fábrica. Antes de salvar, o sistema verifica se aquele número de identificação já está sendo utilizado. Se estiver, impede o cadastro duplicado; se não estiver, registra a nova máquina normalmente.