import { useState } from 'react';
import {InfoService} from './infoService' ; 
import { Personnels, Services } from "./data" ; 
import { AddPersonels } from './addpersonels';
export function App(){
    const[ser,setserv] = useState(Services[0].numero) ;
    const [list,setpersonels] = useState(Personnels)
    return(
        <div>
            <InfoService ser={ser} setserv={setserv} list={list}/>
            <AddPersonels list={list} ser={ser} setpersonels={setpersonels} />
        </div>
    )
}