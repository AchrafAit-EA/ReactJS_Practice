import { useEffect, useState } from "react";
function ListeProduits() {
const [produits, setProduits] = useState([]);
const [erreur, setErreur] = useState("");
const [chargement, setChargement] = useState(false);
async function getProduits() {
try {
    setChargement(true);
    setErreur("");
    const response = await fetch(
    "https://fakestoreapi.com/products"

);
    if (!response.ok) {
    throw new Error("Erreur lors du chargement");
}
    const data = await response.json();
    setProduits(data);
} catch (error) {
    setErreur(error.message);
} finally {
    setChargement(false);
}
}
    useEffect(() => {
    getProduits();
        }, []);
    if (chargement) return <p>Chargement...</p>;
    if (erreur) return <p>{erreur}</p>;
    return (
    <ul>
    {produits.map(p => (
    <li key={p.id}>{p.title} - {p.price} $</li>
    ))}
    </ul>
);
}
export default ListeProduits;