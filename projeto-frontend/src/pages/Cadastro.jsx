import {Link, useNavigate, useParams} from "react-router";
import {useForm} from "react-hook-form";
import {criar, modificar, obter} from "../services/tarefaService";
import { useEffect, useState } from "react";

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
        <>
            <h1>Adicionar Tarefas</h1>
            <p>{erro}</p>
            <form onSubmit={handleSubmit(salvar)}>
                <div>
                    <label htmlFor="tarefa">Tarefa</label>
                    <input type="text" id="tarefa" {...register("nome", regras.nome_tarefa)} />
                    {errors?.nome && <p>{errors.nome.message}</p>}
                </div>
                <div>
                    <label htmlFor="descricao">Descrição</label>
                    <input type="text" placeholder="Descrição" id="descricao" {...register("descricao")}/>
                </div>
                <div>
                    <label htmlFor="data">Data</label>
                    <input
                        type="date"
                        id="data"
                        {...register("data", regras.data_tarefa)}
                    />
                    {errors?.data && <p>{errors.data.message}</p>}
                </div>
                <Link to="/">Desistir</Link>
                <button type="submit">Salvar</button>
            </form>            
        </>
    );

}

export default Cadastro;