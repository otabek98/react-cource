import React, { Component } from 'react'
import './style.css'
import {mockData} from './data'


export default class ToDoList extends Component {
    constructor(props) {
        super(props);
        this.state = {
            data: mockData
        }
    }
  render() {
    return (
      <div className='container'>
        <div className='wrapper'>
            <div className="header">
                <h3 className="nav-task">4 Tasks</h3>
                <h6 className="task-count">4 Remain</h6>
            </div>
            <div className="main">
                <div className="task-list">
                  { this.state.data.map((value) =>{
                    return(

                        <li className="task-item" key={value.id}>
                            <label>
                                <input type="checkbox" className="task-checkbox" />
                                <span className="task-text">{value.text}</span>
                            </label>
                            <button className="delete-btn">Delete</button>
                        </li>  
                        )
                    }
                    )}
                     
            </div>
        <div className="footer">
            <input type="text" className="task-input" placeholder="Add a new task..." />
            <button className="add-btn">Add</button>
        </div>
        </div>
      </div>
        </div>
    )
  }
}
