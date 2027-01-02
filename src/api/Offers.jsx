import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function ListeOffres() {

    const [offres, setOffres] = useState(()=>{
    return JSON.parse(localStorage.getItem("offres")) || []
    }
);
    const navigate = useNavigate();

    async function getOffres() {
        const response = await fetch(
            "https://fakestoreapi.com/products"
        );

        const data = await response.json();
        setOffres(data);
        localStorage.setItem("offres", JSON.stringify(data));
    }

    async function supprimerOffre(id) {
        await fetch(
            `https://fakestoreapi.com/products/${id}`,
            { method: "DELETE" }
        );

        setOffres(offres.filter(o => o.id !== id));
    }

    useEffect(() => {
        getOffres();
    }, []);

    return (
        <div>
            <h2>listes des Produits :</h2>
            <table border={1}>
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Price</th>
                        <th colSpan={2}>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {offres.map((e)=>(<tr>
                        <td>{e.title}</td>
                        <td>{e.price}</td>
                        <td><button onClick={()=>navigate(`/details/${e.id}`)}>Voir détails</button></td>
                        <td><button onClick={()=>supprimerOffre(e.id)}>Supprimer</button></td>

                    </tr>))}
                </tbody>
            </table>
        </div>
    );
}