import React, { Component } from 'react'
import ClassComponents from '../ClassComponents';
import FunctionalComponents from '../FunctionalComponents'
 class Root extends Component {
  render() {
    return (
      <div>
        <ClassComponents/>
        <hr />
        <FunctionalComponents />
      </div>
    )
  }
}

export default Root;
