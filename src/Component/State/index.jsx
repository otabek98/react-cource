import React, { Component } from 'react'
import './style.css'
import {Button as Btn, Button} from '../Button'

export default class State extends Component {
    constructor(props) {
        super(props);
        this.state ={
            count: 0,
            name: 'Otabek',
            username: ''
        }
    }
    render(){
        const increment = ()=>{
            this.setState({count: this.state.count + 1, name : "Yusuf"})                    
               
    
        }
        const decrement = ()=>{
            if (this.state.count > 0) {
                this.setState({count: this.state.count- 1 , name : "Otabek"})
            }
        }
        const onChange = (e)=>{
            this.setState({username: e.target.value})
            
        }
        const SelectItem = (e)=>{
            this.setState({username: e.target.value})
        }
        const onCheck = (e)=>{
            this.setState({username: e.target.checked})
        }
        return (
            <div>
                <h1>Products {this.state.count}</h1>
                <h3> Name: {this.state.name}</h3>
                <h3>Username: {this.state.username}</h3>
                <button onClick={decrement}>-</button>
                <button  onClick={increment}>+</button>
                <p>============================================</p>
                <input onChange={onChange} type="text" placeholder='username' />
                <select onChange={SelectItem}>
                    <option value="uzb">UZB</option>
                    <option value="ru">RU</option>
                    <option value="en">EN</option>
                </select>
                <input onChange={onCheck} type="checkbox" />
             </div>
    )
  }

}
