import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { useState } from "react";
import{confirmeComande,supprimerComandes} from './ComandeSlice'

export function ListeCommandes(){
    const [rech,setrech] = useState('')
    const lesCommandes = useSelector(state=>state.gestionCommandes.Liste_Commandes);
    const dispatch = useDispatch();
    function supprimer(num){
        dispatch(supprimerComandes(num))
    };
    function confirmee(c){
        dispatch(confirmeComande(c.numero))
    }
    return(
        <div>
            Nom : <input type="text" value={rech} onChange={(e)=>setrech(e.target.value)} /> <br />
            {lesCommandes.filter((c)=>c.client.toLocaleLowerCase().includes(rech.toLocaleLowerCase())).map((e) =>
                <div key={e.numero}>
                    <p>Commande : {e.numero}</p>
                    <p>Client : {e.client}</p>
                    <p>Produit : {e.produit}</p>
                    <p>Quantite : {e.quantite}</p>
                    <p>Prix Total : {e.prix}</p>
                    <p>Statut : {e.statut}</p>
                    <button onClick={()=>confirmee(e)}>Confirmer</button>
                    <button onClick={()=>supprimer(e.numero)}>Supprimer</button>
                </div>
            )}
        </div>
    )
}