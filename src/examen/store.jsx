import { configureStore } from "@reduxjs/toolkit";
import { Slice } from "./ComandeSlice";
export const store = configureStore({
    reducer:{
        gestionCommandes: Slice.reducer 
    }
});