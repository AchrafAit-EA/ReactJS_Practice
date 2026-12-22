import { use, useState } from 'react'
import {Livres} from './data.js'
import './style.css' ;
export function Liste(){
    const [titre,settitre] = useState('')
    const [auteur,setauteur] = useState('')
    const [categorie,setcategorie] = useState('')
    const [livre,setlivre] = useState(Livres)
    const [rech,setrech] = useState('')
    function ajouter(e){
        e.preventDefault();
        const Groupe = {
            id : livre.length + 1,
            titre : titre,
            auteur : auteur,
            categorie : categorie,
            disponible : true 
        }
        setlivre([...livre,Groupe]);
        settitre('');
        setauteur('');
        setcategorie('');

    }
    function supprimer(id){
        setlivre(livre.filter((e)=> e.id != id ));
    }
    return(
        <>
        <div className='info'>
            <h2 className='h2'>Gestion des Livres : </h2>
            <fieldset>
                <legend>Vos infos : </legend>
            <form  onSubmit={ajouter} >
                Titre : <input type="text" value={titre} onChange={(e)=>settitre(e.target.value)} />  <br /><br />
                Auteur : <input type="text" value={auteur} onChange={(e)=>setauteur(e.target.value)} /><br /><br />    
                Categorie : <input type="text" value={categorie} onChange={(e)=>setcategorie(e.target.value)} />  <br /><br />   
                <button type='submit'>Ajouter</button> <br /><br />
             </form>
             </fieldset>
        </div> 
        <div>
            <h2>Chercher Avec le Titre ou auteur : </h2>
            Rechercher : <input type="text" value={rech} onChange={(e)=>setrech(e.target.value)} /> <br />
            {/* <button onClick={rechercher}>Rechercher </button> <br /><br /> */}
            <table border={1}>
                <thead>
                    <tr>
                        <th>id</th>
                        <th>Titre</th>
                        <th>Auteur</th>
                        <th>Categorie</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                        {livre.filter((x)=>(x.titre).toLocaleLowerCase().includes(rech)).map((e)=>(
                            <tr>
                                <td>{e.id}</td>
                                <td>{e.titre}</td>
                                <td>{e.auteur}</td>
                                <td>{e.categorie}</td>
                                <td><button type="reset" value={e.id} onClick={()=>supprimer(e.id)}>Supprimer</button></td>
                            </tr>
                        ))}
                </tbody>
                
            </table>
        </div>
        </>
    )
}