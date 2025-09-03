const CallBackChild=(props)=>{
    console.log(props);
    
    const handleData=()=>{
        props.getData("hello react")
    }
   
    return(
        <div>
            <h1>this is callback child </h1>
            <button onClick={()=>handleData()}>send Data</button>
        </div>
    )
}
export default CallBackChild;