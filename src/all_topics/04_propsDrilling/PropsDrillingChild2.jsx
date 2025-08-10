const PropsDrillingChild2=(props)=>{

    return (
        <div>
            <h1>this is child2 props</h1>
            <h1>{props.data}{props.arr[1]} {props.obj.ename}{props.obj.id}</h1>
        </div>
    )
}
export default PropsDrillingChild2