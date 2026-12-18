import { useSelector } from "react-redux";
import { Supprimer } from "./supprimer";
import { Modiffier } from "./modifier";
import { useState } from "react";
export function Afficher(){
    const liste = useSelector(e=>e.liste_Personnes.liste_Personnes);
    const[rech,setrech]= useState('');
    return(
        <div>
            <div>
                <h3>Rechercher Par Nom & Prenom :</h3>
                Nom & Prenom : <input type="text" value={rech} onChange={(e)=>setrech(e.target.value)} />
            </div>
            <h2>Listes des Personnes </h2>
            <table border={1}>
                <thead>
                    <tr>
                        <th>id</th>
                        <th>Nom</th>
                        <th>Prenom</th>
                        <th>Age</th>
                        <th>Actions</th>
                        <th>Modifier</th>
                    </tr>
                </thead>
                <tbody>
                    {liste.filter((p)=>p.nom.toLocaleLowerCase().includes(rech.toLocaleLowerCase())||p.prenom.toLocaleLowerCase().includes(rech.toLocaleLowerCase()))
                    .map((e)=><tr>
                        <td>{e.id}</td>
                        <td>{e.nom}</td>
                        <td>{e.prenom}</td>
                        <td>{e.age}</td>
                        <td>
                            <Supprimer id={e.id}/>
                        </td>
                        <td>
                            <Modiffier id={e.id}/>
                        </td>
                    </tr>)}
                </tbody>
            </table>
        </div>
    )
}