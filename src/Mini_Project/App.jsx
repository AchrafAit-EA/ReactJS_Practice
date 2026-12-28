import { Afficher } from "./Afficher"
import { Ajouter } from "./ajouter"
import { Rechercher } from "./rechercher"
import { Modiffier } from "./modifier"
import {Routes, Route, Link } from "react-router-dom";
export function App(){
    return (
        <>
            <nav>
                <Link to="/">lister les livres </Link> <br />
                <Link to="/Ajouter">ajouter</Link> <br />
                <Link to="/Rechercher">rechercher</Link> <br />
            </nav>
            <Routes>
                <Route path="/" element={<Afficher/>}/>
                <Route path="/Ajouter" element={<Ajouter/>}/>
                <Route path="/modifier" element={<Modiffier/>}/>
                <Route path="/Rechercher" element={<Rechercher/>}/>
            </Routes>
        </>
    )
}