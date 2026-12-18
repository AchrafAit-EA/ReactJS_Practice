import { useDispatch } from "react-redux";
import {supprimerPersonne} from './listEtudiant'
export function Supprimer({id}){
    const dispatch = useDispatch();
    function supprimer(){
        dispatch(supprimerPersonne(id))
    }
    return(
        <>
            <div>
                <button onClick={supprimer}>Supprimer</button>
            </div>
        </>
    )
}