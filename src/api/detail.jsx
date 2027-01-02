import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function DetailOffre() {

    const { id } = useParams();
    const navigate = useNavigate();
    const [offre, setOffre] = useState({});

    const getOffre = async () => {
        const response = await fetch(
            `https://fakestoreapi.com/products/${id}`
        );

        const data = await response.json();
        setOffre(data);
    };

    useEffect(() => {
        getOffre();
    }, [id]);

    return (
        <div>
            <h2>Détails</h2>
            <h3>{offre.title}</h3>
            <p>Price : {offre.price} $</p>
            <p>Description : {offre.description}</p>

            <button>Postuler</button>

            <button onClick={() => navigate(-1)}>
                Retour
            </button>
        </div>
    );
}