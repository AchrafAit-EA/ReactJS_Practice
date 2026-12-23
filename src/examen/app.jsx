import {Provider } from 'react-redux'
import { store } from './store'
import { ListeCommandes } from './Lsitecom'
import { FormNew } from './formnew'
import {CommandeConfirmee} from './confirmecommande'
export function App(){
    return(
        <div>
            <Provider store={store}>
                <ListeCommandes/>
                <FormNew/>
                <CommandeConfirmee/>
            </Provider>
        </div>
    )
}