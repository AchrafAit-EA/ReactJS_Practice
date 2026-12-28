import { useDispatch } from "react-redux"
import {rechercher_titre} from './Slice'
export function Rechercher(){
    const dispatch = useDispatch();
    return(
        <div>
            <h1>Rechercher un Livre : </h1>
            Titre : <input type="text" onChange={(e)=>dispatch(rechercher_titre(e.target.value))} />
        </div>
    )
}