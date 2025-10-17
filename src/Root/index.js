import React, { Component } from "react";
import Navbar from "../Component/Navbar";
import State from "../Component/State";

export default class Root extends Component {
  render() {
    return (
      <div>
        <Navbar title='Otabek' status='Student' />
        <State />
      </div>
    );
  }
}
