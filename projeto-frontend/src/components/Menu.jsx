import { NavLink } from "react-router";
import "./Menu.css";

function Menu(){
    return (
        <nav>
            <ul>
                <li><NavLink to="/" >Voltar ao início</NavLink></li>
                <li><NavLink to="/cadastro" >Adicionar Tarefa</NavLink></li>
                <li><NavLink to="/listagem" >Visualizar Tarefas</NavLink></li>
            </ul>
        </nav>
    )
};

export default Menu;