const fs = require('node:fs'); //Ele fica responsavel por acessar, ler, e manipular arquivos, sendo o caminho do arquivo
const path = require("node:path"); //Ele é responsavel por organizar os caminhos para localizar arquivos.

const caminho = path.join(__dirname, 'maquinas.json'); //("identifica a pasta e juntas os caminhos corretamente")

function carregarDados()  { //(função responsavel por carregar od dados das maquinas)
    try {    
        if (!fs.existsSync(caminho)) {
            console.warn("aviso: 'maquinas.json' nao encontrado. Iniciando lista vazia.");
            return [];
        }
        const texto = fs.readFileSync(caminho, 'utf-8');

        if (!texto.trim()) {
            return [];
        }
        return JSON.parse(texto);
    } catch (erro) {
        console.error("Erro critico ao carregar dados:", erro.message); //(mensagem de erro)
        return [];
    }
}

// (try e catch: tentam executar o código e tratam possíveis erros)

const dados = carregarDados();
console.log("maquinas carregadas com sucesso:", dados.length);

module.exports = {
    carregarDados
} //(permite utilizar a função em outros arquivos.)


// RESUMO 

//  Sua função é localizar o arquivo maquinas.json, ler as informações armazenadas nele e carregar os dados para que possam ser utilizados em outras partes do sistema.
    // Esse sistema serve para gerenciar e armazenar informações das máquinas, permitindo que os dados sejam carregados e utilizados em diferentes partes dentro do projeto, O código utiliza o módulo fs para acessar e ler arquivos, o path para localizar o arquivo maquinas.json e o JSON.parse() para transformar as informações em dados que o JavaScript consegue interpretar. Também utiliza try e catch para identificar e tratar possíveis erros, evitando que o sistema pare de funcionar. Por fim, a função module.exports permite compartilhar os dados com outros arquivos do projeto.

