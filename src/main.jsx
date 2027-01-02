import { createRoot }  from 'react-dom/client'
import { Provider } from 'react-redux'
import { BrowserRouter } from "react-router-dom";

//  import App from './TP1/App' '
// import { App } from './TP2/App'
// import { App } from './TP3/App'
// import { App } from './test.jsx'
// import App from './TP5/App'
// import { FormGrande  } from './TP6/App'
// import {App} from './exam/App' de maudni 27/10/26 
// import {App} from "./testMD/app"  de maudni Controle 1 test 1

// import {App} from './test2Controle/app' controle 1 test 2
// import { App } from './test3Controle/app' controle 1 test 3
// import {App} from './test4Controle/app' controle 1 test 4
// import { App } from './test5controle/app' controle 1 test 5
// import  App  from './TP7/app' controle 2 test 1  
// import {App} from './TP8/app' TP 8 de lmaudni 
// import {App} from './TP9/app' TP9 9 de maudn 
// import { App } from './testJAM/app'
// import {App} from './reduce/app'  hado dyal reduxe 
// import store from './reduce/store'

// import App from './game/app' 

// import App from './state/app' 
// import {App} from './GestionLivre/app'
// import {Event} from './Event/event' 
// import {App} from './Event/app' test de jamaoui
// import {App} from './redux2/app' redux2 
// import {App} from './redux3/app' redux3
// import {App} from './examen/app'  exmaen 
// import App from './GestionProduit/App'
// import store  from './GestionProduit/store';
// import App  from './Portfolio_achraf/App'; 
// import {Store} from './Mini_Project/store'
// import {App} from './Mini_Project/App'  
// import ListeProduits from './api/Produit' 
import App  from './api/app';
createRoot(document.getElementById('root')).render(
    // <Provider store={store}>
    //   <App/>
    // </Provider>

    // <App/> 
    // <App/>  
    // <App/> 
    // <Event/> 
    // <App/>
    // <App/> redux2 
    // <App/> redux3 
    // <App/> examen 
    // <Provider store={store}>
    //     <App/>
    // </Provider>
    // <App/> 
    // <BrowserRouter>
    //     <Provider store={Store}>
    //         <App/>
    //     </Provider>
    // </BrowserRouter> 

    // <ListeProduits/> 

    <App/>

    

  
);
