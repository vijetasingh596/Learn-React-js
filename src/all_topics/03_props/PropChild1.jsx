const PropChild1=(props)=>{
    console.log(props);
    
    return(
        <div>
            <h1> i am child props</h1>
            {/* <h1>{props.data}</h1> */}
            {/* <h1>{props.prop1[2]}{props.prop1[1]}{props.prop1[0]}</h1> */}
            {/* <h1>{props.prop2.id}{props.prop2.ename}</h1> */}
        </div>
    )
}
export default PropChild1