import { createSlice } from "@reduxjs/toolkit";
import {Personnes} from './data'
export const listeSlice = createSlice({
    name:"ListePersonne",
    initialState:{
        liste_Personnes : Personnes,
    },
    reducers:{
        ajouterPersonne:(state,action)=>{state.liste_Personnes.push(action.payload)},
        supprimerPersonne:(state,action)=>{
            state.liste_Personnes = state.liste_Personnes.filter(
                (p)=>p.id != action.payload
            );
        },
        modifierPersonne:(state,action)=>{
            const personne = state.liste_Personnes.find(
                (p)=>p.id === action.payload.id
            );
            if(personne){
                personne.nom = action.payload.nom;
                personne.prenom = action.payload.prenom;
                personne.age = action.payload.age;
            }
        }
    }
}) ;
export const {ajouterPersonne,supprimerPersonne,modifierPersonne} = listeSlice.actions ;

