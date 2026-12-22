import {Provider } from 'react-redux'
import { Store } from './store'
import { Rechercher } from './RechercheFormation'
// import { Afficher } from './afficher'
export function App(){
    return(
        <>
            <div>
                <Provider store={Store}>
                    <Rechercher/> 
                    {/* <Afficher /> */}
                </Provider>
            </div>
        </>
    )
}