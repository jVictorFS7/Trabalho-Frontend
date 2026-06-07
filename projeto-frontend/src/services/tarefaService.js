const url = 'http://localhost:3000/tarefas';

async function criar(tarefa){
    try{
    const resposta = await fetch(url, {
        method: "POST",
        body: JSON.stringify(tarefa),
        headers: {
            "content-type": "application/json"
        }
    });
    const dados = await resposta.json();
    return dados;
    }catch(error){
        console.log("Deu ruim: ", error.message)
    }
}

async function obter(tarefa){
    // por padrão o método é GET, não é necessário declarar o método.
    try{
    const resposta = await fetch(`${url}/${tarefa.id}`);
    const dados = await resposta.json();
    return dados;
    }catch(error){
        console.log("Deu ruim: ", error.message)
    }
}

async function listar(){
    try{
    const resposta = await fetch(url);
    const dados = await resposta.json();
    return dados;
    }catch(error){
        console.log("Deu ruim: ", error.message)
    }
}

async function modificar(tarefa){
    try{
    const resposta = await fetch(`${url}/${tarefa.id}`, {
        method: "PUT",
        body: JSON.stringify(tarefa),
        headers: {
            "content-type": "application/json"
        }
    });
    const dados = await resposta.json();
    return dados;
    }catch(error){
        console.log("Deu ruim: ", error.message)
    }
}

async function remover(tarefa){
    try{
    const resposta = await fetch(`${url}/${tarefa.id}`,{
        mehotd: "DELETE"
    });
    const dados = await resposta.json();
    return dados;
    }catch(error){
        console.log("Deu ruim: ", error.message)
    }
}

export {criar, obter, listar, modificar, remover};