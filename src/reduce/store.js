import { configureStore } from "@reduxjs/toolkit";
import ProuitceSlice from './slicePeresonne'
const store = configureStore({
    reducer:ProuitceSlice.reducer
});
export default store ;