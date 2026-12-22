import { createSlice } from '@reduxjs/toolkit';
import {Produits} from './data'
const ProuitceSlice = createSlice({
    name: 'GestionProduit',
    initialState: {
        list_produits:Produits,
        nomrech:''
    },
    reducers: {
        ajouterProduit:(state,action)=>{state.list_produits.push(action.payload)},
        Rechercher:(state,action)=>{state.nomrech=action.payload}
    }

});

export default ProuitceSlice;
export const{ajouterProduit,Rechercher}=ProuitceSlice.actions;
