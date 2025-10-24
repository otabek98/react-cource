import react, {useState} from "react";

const FunctionalComponents=()=>{

    const [state, setState] = useState({count: 0, name: 'Otabek', age: 27})
    const minus = () => {
            setState({...state, count: state.count - 1})
        }
     const plus = () => {
            setState({...state, count: state.count + 1})
        }
    const onName = (e) => {
        setState({...state, name: e.target.value})
    }    
    return(
        <div>
            <h1>FunctionalComponents: {state.count} -- {state.name} </h1>
            <button onClick={minus}>-</button>
            <button onClick={plus}>+</button>
            <input type="text" onChange={onName} />
        </div>
    )
}

export default FunctionalComponents