import {useEffect, useState} from "react";
import { Link } from "react-router";
import {listar, remover} from "../services/tarefaService";

function Listagem(){

    const [dados, setDados] = useState([]);

    const trataRemover = async (tarefa) => {
        await remover(tarefa);
        setDados(dados.filter((item) => item.id != tarefa.id));
      }

    useEffect(()=>{

        const disparar = async () =>{
            const resposta = await listar();
            setDados(resposta);
        }

        disparar();
    }, []);

    return (
        <>
            <h1>Lista de Tarefas</h1>
            <Link to="/cadastro">+ Adicionar</Link>
            <table>
                <thead>
                    <tr>
                        <th>Tarefa</th>
                        <th>Descrição</th>
                        <th>Data</th>
                        <th>Estado</th>                                
                    </tr>
                    <tbody>
                        {dados.map((item) => (
                        <tr key={item.id}>
                            <td>{item.nome}</td>
                            <td>{item.descricao}</td>
                            <td>{item.data}</td>
                            <td>{item.estado}</td>
                            <td>
                                <Link to={`/tarefa/editar/${item.id}`}>Editar</Link>
                                <Link to="" onClick={() => trataRemover(item)}>Remover</Link>
                            </td>            
                        </tr>
                    ))}</tbody>
                </thead>
            </table>
        </>
    );
};

export default Listagem;