import { createSlice } from "@reduxjs/toolkit";
import { formations } from "./data";
export const Slice = createSlice({
    name:'listeformation',
    initialState:{
        liste_formation : formations,
        formationSelectionne : null
    },
    reducers:{
        selectionneformation:(state,action)=>{
            state.formationSelectionne = action.payload ;
        },
        ajouterformation:(state,action)=>{
            state.liste_formation.push(action.payload);
        }
    }
});
export const {selectionneformation,ajouterformation} = Slice.actions ;