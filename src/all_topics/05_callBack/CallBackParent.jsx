import { useState } from "react";
import CallBackChild from "./CallBackChild";

const CallBackParent=()=>{
    let [data,setData]=useState("")
    function getData(data){
        setData("recieve data from child "+data)
    }
   return(
    <div>
        <h1>hello callback</h1>
        <h1>{data}</h1>
        <CallBackChild getData={getData}/>

    </div>
   )
}
export default CallBackParent;