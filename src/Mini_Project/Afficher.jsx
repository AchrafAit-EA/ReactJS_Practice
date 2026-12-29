import {Supprimer_Livres,selection_livre} from './Slice'
import { useSelector,useDispatch } from "react-redux"
import { useNavigate } from "react-router-dom";
export function Afficher(){
    const formations = useSelector(state=>state.gestions_Livres.Listes_Livres);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    function suprimer(id){
        dispatch(Supprimer_Livres(id));
    }
    const recherche = useSelector(state=>state.gestions_Livres.titre_recherche) ;
    const resultat =  formations.filter((e)=>(e.titre.toLowerCase().includes(recherche.toLowerCase())));
    return(
        <>
            <div>
                <h2>Listes des Livres : </h2>
                
                <table border={1}>
                    <thead>
                        <tr>
                            <th>id</th>
                            <th>Titre</th>
                            <th>Auteur</th>
                            <th>Prix</th>
                            <th colSpan={2}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {resultat.map((e)=>(
                            <tr>
                                <td>{e.id}</td>
                                <td>{e.titre}</td>
                                <td>{e.auteur}</td>
                                <td>{e.prix}</td>
                                <td><button onClick={()=>suprimer(e.id)}>Supprimer</button></td>
                                <td><button onClick={()=>{dispatch(selection_livre(e.id));navigate("/modifier");}}>Modiffier</button></td>
                            </tr>
                        ))}
                    </tbody>
                    
                </table>
            </div>
        </>
    )
}