import { Routes, Route } from "react-router";
import Home from "./pages/Home";
import Cadastro from "./pages/Cadastro";
import Listagem from "./pages/Listagem";
import Menu from "./components/Menu";
import "./App.css";

function App(){
    return(
        <>
        <Menu />
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="cadastro" element={<Cadastro />} />
            <Route path="tarefa/editar/:id" element={<Cadastro />} />
            <Route path="listagem" element={<Listagem />} />
        </Routes>
        </>
    );
};

export default App;