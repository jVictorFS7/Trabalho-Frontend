import { Routes, Route } from "react-router";
import Home from "./pages/Home";
import Cadastro from "./pages/Cadastro";
import Listagem from "./pages/Listagem";

function App(){
    return(
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="cadastro" element={<Cadastro />} />
            <Route path="listagem" element={<Listagem />} />
        </Routes>
    );
};

export default App;