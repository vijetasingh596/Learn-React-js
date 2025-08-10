import { createContext } from "react";

export const globleContext=createContext();

const Context2=(props)=>{
    return(
       <globleContext.Provider value={"hii"}>
       {props.children}
       </globleContext.Provider>
    )
}
export default Context2;