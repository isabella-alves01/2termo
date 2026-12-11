const { carregarDados } = require("./aula1"); // puxa a função que lê as máquinas já salvas lá do arquivo aula1
const { salvarDados } = require("./aula4"); // puxa a função que salva tudo no arquivo lá da aula4

function adicionarMaquinaComValidacao(novaMaquina) { // função pra cadastrar máquina nova sem deixar repetir o ID
    const maquinas = carregarDados(); // pega a lista atual de máquinas que já estão salvas

    const idJaExiste = maquinas.some((m) => m.id === novaMaquina.id); // varre a lista pra ver se já tem alguma máquina com esse mesmo ID (retorna true ou false)

    if (idJaExiste) { // se o ID já existir, entra aqui
        console.error(`[Erro] Operacao cancelada. Ja existe maquina com ID ${novaMaquina.id}`); // manda um erro no terminal avisando que tá repetido
        return false; // para a função aqui mesmo e não salva nada
    }

    maquinas.push(novaMaquina); // se o ID for novo, joga a máquina pro final da lista
    salvarDados(maquinas); // salva a lista atualizada lá no arquivo JSON
    console.log(`[SUCESSO] Maquina ${novaMaquina.nome} adicionada com sucesso!`); // avisa no terminal que deu bom
    return true; // confirma que salvou certinho
}

adicionarMaquinaComValidacao({id: 1, nome: "Torno", setor: "Usinagem", status: "operacional"}); // tenta cadastrar com ID 1 (vai barrar porque já existe)
adicionarMaquinaComValidacao({id: 5, nome: "Guilhotina", setor: "Corte", status: "operacional"}); // tenta cadastrar com ID 5 (vai passar e salvar porque é novo)


// RESUMO
// Esse código cadastra máquinas novas no sistema, mas antes ele confere se o ID já existe pra não duplicar nada. Ele puxa a lista atual com o carregarDados() e usa o .some() pra checar se o ID já tá em uso. Se já tiver, ele cancela tudo e avisa o erro. Se for um ID novo, ele usa o .push() pra colocar a máquina na lista e salva tudo no arquivo JSON com o salvarDados().