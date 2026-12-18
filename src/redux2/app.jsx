import React from "react"
import { Provider } from "react-redux"
import { store } from "./store"
import {Afficher} from './affichage'
import {Ajouter} from './ajouter'
export function App(){
    return(
        <>
            <div>
                <Provider store={store}>
                    <Ajouter/>
                    <Afficher/>
                </Provider>
            </div>
        </>
    )
}