import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ajouterCommandes } from "./ComandeSlice";

export function FormNew() {
    const dispatch = useDispatch();

    const commandes = useSelector(
        state => state.gestionCommandes.Liste_Commandes
    );

    const [client, setClient] = useState("");
    const [produit, setProduit] = useState("");
    const [quantite, setQuantite] = useState("");
    const [prix, setPrix] = useState("");

    function ajouter(e) {
        e.preventDefault();

        const nouvelleCommande = {
            numero: Math.max(0, ...commandes.map(c => c.numero)) + 1,
            client: client,
            produit: produit,
            quantite: Number(quantite),
            prix: Number(prix),
            statut: "En attente"
        };

        dispatch(ajouterCommandes(nouvelleCommande));

        setClient("");
        setProduit("");
        setQuantite("");
        setPrix("");
    }

    return (
        <form onSubmit={ajouter}>
            <h2>Nouvelle commande</h2>

            Client :
            <input type="text" value={client}
                onChange={e => setClient(e.target.value)} required />
            <br />

            Produit :
            <input type="text" value={produit}
                onChange={e => setProduit(e.target.value)} required />
            <br />

            Quantité :
            <input type="number" min="1" value={quantite}
                onChange={e => setQuantite(e.target.value)} required />
            <br />

            Prix Total :
            <input type="number" min="0" value={prix}
                onChange={e => setPrix(e.target.value)} required />
            <br />

            <button type="submit">Ajouter</button>
        </form>
    );
}