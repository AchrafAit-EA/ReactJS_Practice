import { Afficher } from "./Afficher"
import { Ajouter } from "./ajouter"
import { Rechercher } from "./rechercher"
import { Modiffier } from "./modifier"
import {Routes, Route, Link } from "react-router-dom";
export function App(){
    return (
        <>
            <nav>
                <Link to="/">lister les livres </Link>,
                <Link to="/Ajouter">ajouter</Link> ,
                <Link to="/Rechercher">rechercher</Link> ,
                <Link to="/modifier" >Modifier</Link>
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