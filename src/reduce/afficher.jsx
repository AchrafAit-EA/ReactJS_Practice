import {useSelector} from 'react-redux'
export default function Affcher(){
    const list = useSelector(s=>s.list_produits)
    return(
        <div>
            <h1>Liste des Produits : </h1>
            {list.map((e)=><div>
                <h1>{e.nom}</h1>
            </div>
                
                )}
        </div>
    )
}