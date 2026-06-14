import {useEffect, useState} from "react";
import { Link } from "react-router";
import {listar, remover} from "../services/tarefaService";
import "./Listagem.css";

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
        <main>
            <header>
                <h1>Lista de Tarefas</h1>
            </header>
            <table>
                <thead>
                    <tr>
                        <th>Tarefa</th>
                        <th>Descrição</th>
                        <th>Data</th>
                        <th>Estado</th>
                        <th>Ações</th>                                
                    </tr>
                </thead>
                <tbody>
                        {dados.map((item) => (
                        <tr key={item.id}>
                            <td>{item.nome}</td>
                            <td>{item.descricao}</td>
                            <td>{item.data}</td>
                            <td>{item.estado}</td>
                            <td id="editar_remover">
                                <Link to={`/tarefa/editar/${item.id}`} id="editar">Editar</Link>
                                <Link to="" onClick={() => trataRemover(item)} id="remover">Remover</Link>
                            </td>            
                        </tr>
             ))}</tbody>
            </table>
            <Link to="/cadastro" id="adicionar_tarefa">Adicionar Tarefa</Link>
        </main>
    );
};

export default Listagem;