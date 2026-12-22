import { useSelector } from "react-redux"
export function Afficher(){
    const formations = useSelector(state=>state.gestionformation.formationSelectionne)
    return(
        <>
            <div>
                <h1>InfoFormation : </h1>
                <h2>Formation selectionne</h2>
                {formations &&(
                    <div>
                        <p>Code : {formations.code}</p>
                        <p>Intitule :{formations.intitule} </p>
                        <p>Duree :{formations.duree}</p>
                        <p>Domaine : {formations.domaine}</p>
                    </div>
                )}

            </div>
        </>
    );
}