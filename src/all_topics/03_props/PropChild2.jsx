const PropChild2=(x)=>{
    let {data,obj:{id,ename},arr}=x.propdata
    return (
        <div>
            <h1>I am Prop child2</h1>
            <h1>{data}{id}{ename}{arr[1]}</h1>
        </div>
    )
}
export default PropChild2;