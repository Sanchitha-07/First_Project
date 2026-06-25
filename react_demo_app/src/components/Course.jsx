import react from "react";
import car from "../assets/cc.jpg";


function Course(props){
    return(
        <>
        <div className="card">
            <img src={car}/>
            <h1>{props.name}</h1>
        <p>{props.des}</p>
        </div>
        </>
    );
}

export default Course