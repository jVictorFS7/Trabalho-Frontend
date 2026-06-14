import { useEffect, useState } from "react";
import { listar } from "../services/tarefaService";
import "./Home.css";

function Home(){
    const [tarefasHoje, setTarefasHoje] = useState([]);

    useEffect(() => {
        const carregar = async () => {
            const tarefas = await listar();

            const hoje = new Date();
            hoje.setHours(0, 0, 0, 0);

            const filtradas = tarefas.filter((tarefa) => {
                if (!tarefa.data) return false;

                const [ano, mes, dia] = tarefa.data.split("-").map(Number);
                const dataTarefa = new Date(ano, mes - 1, dia);
                dataTarefa.setHours(0, 0, 0, 0);

                return dataTarefa.getTime() === hoje.getTime();
            });

            setTarefasHoje(filtradas);
        };

        carregar();
    }, []);

    return( 
        <main class="main_paginas">
            <header>
                <h1>Tarefas de Hoje</h1>
            </header>
            <section>
                {tarefasHoje.length === 0 ? (
                <p>Nenhuma tarefa para hoje 🎉</p>
            ) : (
                <ul>
                    {tarefasHoje.map((tarefa) => (
                        <li key={tarefa.id}>
                            <strong>{tarefa.nome}</strong> - {tarefa.descricao}
                        </li>
                    ))}
                </ul>
            )}
            </section>
        </main>
    );
};

export default Home;