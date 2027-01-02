import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AjouterOffre() {
    const navigate = useNavigate();

    const [offre, setOffre] = useState({
        poste: "",
        entreprise: "",
        salaire: "",
        ville: "",
        description: ""
    });

    // (4) Envoyer les données avec POST
    const ajouterOffre = async () => {
        const response = await fetch(
            "https://fakestoreapi.com/products",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(offre)
            }
        );

        if (!response.ok) {
            throw new Error("Erreur lors de l'ajout");
        }
    };

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            await ajouterOffre(); // (5)
            navigate("/");        // (6)
        } catch (error) {
            alert(error.message);
        }
    };

    return (
        <div>
            <h2>Ajouter une offre</h2>

            <form onSubmit={handleSubmit}>
               Poste: <input
                    placeholder="Poste"
                    value={offre.poste}
                    onChange={(e) =>
                        setOffre({ ...offre, poste: e.target.value })
                    }
                /> <br />

                Entreprise : <input
                    placeholder="Entreprise"
                    value={offre.entreprise}
                    onChange={(e) =>
                        setOffre({ ...offre, entreprise: e.target.value })
                    }
                /> <br />

                Salaire : <input
                    type="number"
                    placeholder="Salaire"
                    value={offre.salaire}
                    onChange={(e) =>
                        setOffre({ ...offre, salaire: e.target.value })
                    }
                /> <br />

                Ville :<input
                    placeholder="Ville"
                    value={offre.ville}
                    onChange={(e) =>
                        setOffre({ ...offre, ville: e.target.value })
                    }
                /> <br />

                Description : <textarea
                    placeholder="Description"
                    value={offre.description}
                    onChange={(e) =>
                        setOffre({ ...offre, description: e.target.value })
                    }
                /> <br />

                <button type="submit">Ajouter</button>
            </form>
        </div>
    );
}