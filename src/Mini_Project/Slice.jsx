import {livres} from './data'
import { createSlice } from "@reduxjs/toolkit";
export const Slice = createSlice({
    name:'bibliotique',
    initialState:{
        Listes_Livres : livres ,
        selection_livre : null,
        titre_recherche:''
    },
    reducers:{
        ajouter_Livres:(state,action)=>{
            state.Listes_Livres.push(action.payload)
        },
        Supprimer_Livres:(state,action)=>{
            state.Listes_Livres = state.Listes_Livres.filter((p)=>{
                return p.id !== action.payload
            });
        },
        selection_livre:(state,action)=>{
            state.selection_livre = state.selection_livre.find((e)=>
            e.id === action.payload 
        )
        },
        rechercher_titre:(state,action)=>{
            state.titre_recherche = action.payload
        },
        Modifier_livres:(state,action)=>{
            const Personne = state.Listes_Livres.find((e)=>
                e.titre === action.payload.id
            );
            if(Personne){
                Personne.titre = action.payload.titre;
                Personne.auteur = action.payload.auteur;
                Personne.prix = action.payload.prix
            }
        }

    }
})
export const{ajouter_Livres,Supprimer_Livres,Modifier_livres,selection_livre,rechercher_titre} = Slice.actions ;