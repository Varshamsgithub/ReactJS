//component-heart of react,JS class and function is known as component

//2 TYPES OF COMPONENT
//Functional Component -- stateless component -- state component can't be used directly
//Class Component -- statefull componet --state component can be used directly

/*2types of export method:
export -- export multiple component in a single file -- import {App} from "./App.js"
export default -- can access the component only single time -- import App from "./App.js"

<div>-- the first div is the body for reactjs
*/

//FUNCTIONAL COMPONENT:

function App(){
    return(
        <div>
            <h1>Hello ReactJS , I am Functional component..!</h1>
        </div>
    )
}
export default App;


export function App(){
    return(
        <div>
            <h1>Hello ReactJS , I am Functional component..!</h1>
        </div>
    )
}
    

//class component:

import React from "react";
class App extends React.Component{
    render(){
        return(
            <div>
                <h1>Hey i am class component</h1>
            </div>
        )
    }
}
export default App;
