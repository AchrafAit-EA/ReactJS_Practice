import  {TextField}  from "./test"
import { Fruits } from "./fruits"
export function App(){
   const fruits_array = ['Avocat','Lemon','Fraise','Pomme','Apple'] ;
    return(
        <div>
            {/* <TextField labelname={"first name"} inputname={"first name"}>  achraf  </TextField> */}
                {/* <TextField labelname={"laste name"} inputname={"laste name"}> 
                    Lorem ipsum, dolor sit amet consectetur adipisicing 
                    elit. Quibusdam eos repellendus quidem quo ipsam 
                    repellat ad dolor dolorem sed labore? Praesentium 
                    ut et quo quae harum possimus quia, excepturi expedita?
                </TextField> */}


                <Fruits fruits={fruits_array}/>                    

        </div>
    )
}