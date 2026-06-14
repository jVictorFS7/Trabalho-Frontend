import {Link, useNavigate, useParams} from "react-router";
import {useForm} from "react-hook-form";
import {criar, modificar, obter} from "../services/tarefaService";
import { useEffect, useState } from "react";
import "./Cadastro.css";

function Cadastro(){
    const {register, handleSubmit, reset,  formState: { errors }} = useForm();
    const navigate = useNavigate();
    const { id } = useParams();
    const [erro, setErro] = useState();

    const salvar = async (dados) => {
        dados.estado = definirEstado(dados.data);
        try {
              if (id) {
                await modificar({ id, ...dados });
              } else {
                await criar(dados);
              }
              navigate("/listagem");
            } catch (error) {
              setErro(error.message);
            }
    }
    
    useEffect(() => {
        if (!id) {
          return;
        }
    
        const disparar = async () => {
          const resposta = await obter({id});
          reset(resposta);
        }
    
        disparar();
      }, []);

    const regras = {
        nome_tarefa: {
            required: "Nome é obrigatório",
            minLength: {
                value: 3,
                message: "O nome tem que ter no mínimo 3 caracteres",
            },
            maxLength: {
                value: 60,
                message: "O nome deve ter no máximo 60 caracteres",
            },
            validate: (value) =>
            value.trim().length > 0 || "O nome não pode ser vazio"
        },
        data_tarefa: {
            required: "A data é obrigatória",
            validate: {
            dataMinima: (value) => {
                if (!value) return true;
                const [ano, mes, dia] = value.split("-").map(Number);
                const dataInformada = new Date(ano, mes - 1, dia);               
                const hoje = new Date();
                hoje.setHours(0, 0, 0, 0); // zera hora
                return dataInformada >= hoje || "A data não pode ser anterior a hoje";
            },},},
    };

    const definirEstado = (dataString) => {
        const [ano, mes, dia] = dataString.split("-").map(Number);

        const dataTarefa = new Date(ano, mes - 1, dia);
        dataTarefa.setHours(0, 0, 0, 0);

        const hoje = new Date();
        hoje.setHours(0, 0, 0, 0);

        if (dataTarefa < hoje) {
            return "ATRASADA";
        }

        if (dataTarefa.getTime() === hoje.getTime()) {
            return "ATIVA";
        }

        return "PENDENTE";
    };
    
    
    return (
        <main class="main_paginas">
            <header>
                <h1>Adicionar Tarefas</h1>
            </header>
            <p>{erro}</p>
            <form onSubmit={handleSubmit(salvar)}>
                <div class="campos">
                    <label htmlFor="tarefa">Tarefa</label>
                    <input type="text" placeholder="Qual será a tarefa?" id="tarefa" {...register("nome", regras.nome_tarefa)} />
                    {errors?.nome && <p class="msg_erro">{errors.nome.message}</p>}
                </div>
                <div class="campos">
                    <label htmlFor="descricao">Descrição</label>
                    <input type="text" placeholder="Escreva uma breve descrição" id="descricao" {...register("descricao")}/>
                </div>
                <div class="campos">
                    <label htmlFor="data">Data</label>
                    <input
                        type="date"
                        id="data"
                        {...register("data", regras.data_tarefa)}
                    />
                    {errors?.data && <p class="msg_erro">{errors.data.message}</p>}
                </div>
                <button type="submit">Salvar</button>
            </form>            
            <Link to="/" id="botao_voltar">Voltar</Link>
        </main>
    );

}

export default Cadastro;