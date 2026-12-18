// import { ConfigureStore } from "@reduxjs/toolkit";
// import {listeSlice} from './listEtudiant'
// export const store = ConfigureStore({
//     reducer:listeSlice.reducer
// })

import { configureStore } from "@reduxjs/toolkit";
import { listeSlice } from './listEtudiant';

export const store = configureStore({
    reducer:{ 
        liste_Personnes:listeSlice.reducer
    }
});