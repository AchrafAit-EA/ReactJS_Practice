import { useSelector } from "react-redux";
import { useState } from "react";
import {niveaux,domaines} from './data'
import { Afficher } from "./afficher";1
export function Rechercher(){
    const lesFormations = useSelector(
        state=>state.gestionformation.liste_formation
    );
    // console.log(lesFormations);
    const[domaine,setdomaine] = useState('') ;
    const [niveau,setniveau] = useState('') ;
    const [liste,setliste] = useState([]);
    function rechecher(){
            const result = lesFormations.filter((e)=>
                (domaine==='' || e.domaine === domaine)&&
                (niveau === '' || e.niveau === niveau)) 
                //  console.log("result",result)
                 setliste(result)
    }


    return(
        <>
            <div>
                <h1>Recherche Formation </h1>
                Domaine : <select value={domaine} onChange={(y)=>setdomaine(y.target.value)}>
                    <option value="">Choisir Votre domaine : </option>
                    {domaines.map((e)=><option value={e} >{e}</option>)}
                </select><br />
                Niveau : <select value={niveau} onChange={(y)=>setniveau(y.target.value)}> 
                    <option value="">Choisir Votre niveau :</option>
                    {niveaux.map((e)=><option value={e} >{e}</option>)}
                </select>
                <button onClick={rechecher}>Rechercher</button> <br />
                Formation Trouve : <br />
                <ul>
                    {liste.map((e)=><li>{e.intitule}</li>)}
                </ul>

            </div>
        </>
    )
}