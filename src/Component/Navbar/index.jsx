import react from "react";
import './style.css';
import { Button } from "../Button";

class Navbar extends react.Component {
    constructor() {
        super();
    }
    render() {
        return (
            <div className="navbar">
               <h1> Navbar: {this.props.title}  </h1>
               <h6> Status:  {this.props.status} </h6>
                <Button title="Click me"></Button>
                <Button title="Login"></Button>
                <Button ></Button>
            </div>
        )
    }
}
export default Navbar;