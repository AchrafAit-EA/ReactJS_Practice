import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import ListeOffres from "./Offers";
import AjouterOffre from "./ajouter";
import DetailOffre from "./detail";

export default function App() {
    return (
        <BrowserRouter>
            <nav>
                <Link to="/">Offres</Link>
                <Link to="/ajouter">Ajouter une offre</Link>
            </nav>

            <Routes>
                <Route path="/" element={<ListeOffres />} />
                <Route path="/ajouter" element={<AjouterOffre />} />
                <Route path="/details/:id" element={<DetailOffre />} />
            </Routes>
        </BrowserRouter>
    );
}