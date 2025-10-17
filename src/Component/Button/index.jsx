import react, {Component} from "react";
import './style.css';
export class Button extends Component {
render(){
    return(
        <button className="btn">{this.props.title || 'Click'}</button>
    )
}
}