import { criar, obter, listar, modificar, remover } from "./tarefaService.js";

async function main(){
    let tarefa = {};

    let resposta = await criar (tarefa);

    console.log("Tarefa criada...", resposta);

    resposta= await listar();
    console.log("Tarefas listadas...", resposta);

    resposta = await obter(resposta[0]);
    console.log("Tarefa consultada...", resposta);

    resposta = await modificar({id:resposta.id, nome:resposta.nome, descricao: resposta.descricao, data: resposta.data});
    console.log("Tarefa atualizada...", resposta);

    resposta = await remover(resposta);
    console.log("Tarefa removida...", resposta);
}

main();