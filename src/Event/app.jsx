import {Counter} from './event' 
import {Form} from './form'
export function App(){
    return(
        <>
            <div>
                <Counter initialvalue={2} step={3}/>  <br /><br />
                <Form/>
            </div>
        </>
    )
}