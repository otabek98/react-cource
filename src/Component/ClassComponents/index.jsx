import React, { Component } from 'react'

export default class ClassComponents extends Component {
    constructor(props){
        super(props);
        this.state ={
            count: 0,
            name: ''
        }
    }
  render() {

    const minus =()=>{
        this.setState({count: this.state.count - 1})
    }
    const plus =()=>{
        this.setState({count: this.state.count + 1})
    }
    const onClass = (e) => {
        this.setState({name: e.target.value})
    }

    return (
      <div>
        <h1>ClassComponents: {this.state.count} - {this.state.name} </h1>
        <button onClick={minus}>-</button>
        <button onClick={plus}>+</button>
        <input type="text" onChange={onClass} />
      </div>
    )
  }
}
