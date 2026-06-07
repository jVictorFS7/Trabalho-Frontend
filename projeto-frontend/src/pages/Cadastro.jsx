import {Link, useNavigate} from "react-router";
import {useForm} from "react-hook-form";
import {criar} from "../services/tarefaService";

function Cadastro(){
    const {register, handleSubmit} = useForm();
    const navigate = useNavigate();

    const salvar = async (dados) => {
        await criar(dados);
        navigate("/");
    }    
    
    return (
        <>
            <h1>Adicionar Tarefas</h1>
            <form onSubmit={handleSubmit(salvar)}>
                <input type="text" placeholder="Tarefa"{...register("nome")}/>
                <input type="text" placeholder="Descrição"{...register("descricao")}/>
                <input type="date" placeholder="Data"{...register("data")}/>
                <input type="text" placeholder="Estado"{...register("estado")}/>
                <Link to="/">Desistir</Link>
                <button type="submit">Salvar</button>
            </form>            
        </>
    );

}

export default Cadastro;