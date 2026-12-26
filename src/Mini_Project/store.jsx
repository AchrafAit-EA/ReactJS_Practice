import { configureStore } from "@reduxjs/toolkit";
import {Slice} from './Slice'
export const Store = configureStore({
    reducer:{
        gestions_Livres:Slice.reducer 
    }
})