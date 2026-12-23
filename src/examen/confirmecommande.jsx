import { useSelector } from "react-redux";

export function CommandeConfirmee() {

    const lesCommandes = useSelector(
        state => state.gestionCommandes.Liste_Commandes
    );

    const commandesConfirmees = lesCommandes.filter(
        c => c.statut === "Confirmée"
    );

    return (
        <div>
            <h2>Les commandes confirmées</h2>

            <table border="1">
                <thead>
                    <tr>
                        <th>Numero</th>
                        <th>Client</th>
                        <th>Produit</th>
                        <th>Quantité</th>
                        <th>Prix</th>
                        <th>Statut</th>
                    </tr>
                </thead>

                <tbody>
                    {commandesConfirmees.map((e) =>
                        <tr key={e.numero}>
                            <td>{e.numero}</td>
                            <td>{e.client}</td>
                            <td>{e.produit}</td>
                            <td>{e.quantite}</td>
                            <td>{e.prix}</td>
                            <td>{e.statut}</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}