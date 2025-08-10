const CallBackChild=(props)=>{
    console.log(props.getData());
    
    const handleData=()=>{
        props.getData("hello react")
    }
    return(
        <div>
            <h1>this is callback child </h1>
            <button onClick={handleData}>click</button>
        </div>
    )
}
export default CallBackChild;