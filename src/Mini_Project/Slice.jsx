import livres from './data'
import { createSlice } from "@reduxjs/toolkit";
export const Slice = createSlice({
    name:'Livres',
    initialState:{
        Listes_Livres : livres ,
    },
    reducers:{
        ajouter_Livres:(state,action)=>{
            state.Listes_Livres.push(action.payload)
        },
        Spprimer_Livres:(state,action)=>{
            state.Listes_Livres = state.Listes_Livres.filter((p)=>{
                p.id !== action.payload
            });
        },
        Modifier_livres:(state,action)=>{
            const Personne = state.Listes_Livres.find((e)=>
                p.titre === action.payload
            );
            if(Personne){
                Personne.titre = action.payload.titre;
                Personne.auteur = action.payload.auteur;
                Personne.prix = action.payload.prix
            }
        }

    }
})
export const{ajouter_Livres,Spprimer_Livres,Modifier_livres} = Slice.actions ;