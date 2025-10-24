import React, { Component } from 'react'
import Button from '../Button'
import { Card } from '../Card';
import {data} from '../Card/data.js'

export default class Root extends Component {
  render() {
    return (
      <div>
        {/* <Button height={50} background={'red'} width ={200}> Login </Button >
        <Button height={60} background={'blue'} width ={180}> Login </Button >
        <Button height={70} background={'black'} width ={150}> Login </Button >
        <Button height={80} background={'yellow'} width ={120}> Login </Button > */}
        {/* <Button width={200} height={35} type={'primary'}> Login </Button >
        <Button width={100} height={55} type={'secondary'}> Login </Button >
        <Button > Login </Button > */}
        {
          data.map(value=>{
            return(
              
              <Card key={value.id}  data={value}/>
              
            )
          })
        }


      </div>
    )
    }
}
