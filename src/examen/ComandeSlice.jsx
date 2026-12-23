import { createSlice } from "@reduxjs/toolkit";
import {commandes} from './data' ;
export const Slice = createSlice({
    name: 'Commandes',
    initialState:{
        Liste_Commandes : commandes
    },
    reducers:{
        ajouterCommandes:(state,action)=>{
            state.Liste_Commandes.push(action.payload);
        },
        supprimerComandes:(state,action)=>{
            state.Liste_Commandes = state.Liste_Commandes.filter((e)=>
                e.numero !== action.payload
            );
        },
        confirmeComande:(state,action)=>{
            const Commande = state.Liste_Commandes.find((c)=>
                c.numero === action.payload 
            );
            if(Commande){
                Commande.statut = 'Confirmée' ;
            }
        },
    }
})
export const {ajouterCommandes,supprimerComandes,confirmeComande} = Slice.actions ;