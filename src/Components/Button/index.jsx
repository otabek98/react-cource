import React, { Component } from 'react'
import { ButtonWrapper, Title } from './style.js'

export default class Button extends Component {
  render() {
    console.log(this.props.children);
    return (
      <>
        <ButtonWrapper 
        type={this.props.type}
        h={this.props.height} 
        b={this.props.background} 
        w={this.props.width}> 

          {this.props.children}: {this.props.width}

        </ButtonWrapper>
      </>
    )
  }
}
