//composition -- combining one component to another component to form a new component.
//composition will work for both functional and class component

//functional component
//Using export dafault
function App1(){
    return(
        <div>
            <h3>1st component</h3>
            <App3/>
            <App2/>
        </div>
    )
}
function App2(){
    return(
        <div>
            <h3>2nd component</h3>

        </div>
        
    )
}
function App3(){
    return(
        <div>
            <h3>3rd component</h3>
            <App4/>
        </div>
    )
}
function App4(){
    return(
        <div>
            <h3>4th component</h3>
        </div>
    )
}
export default App1;


//Using export
export function App1(){
    return(
        <div>
            <h3>1st component</h3>
            <App3/>
            <App2/>
        </div>
    )
}
function App2(){
    return(
        <div>
            <h3>2nd component</h3>

        </div>
        
    )
}
function App3(){
    return(
        <div>
            <h3>3rd component</h3>
            <App4/>
        </div>
    )
}
function App4(){
    return(
        <div>
            <h3>4th component</h3>
        </div>
    )
}


//class based component

import React from "react";
class App1 extends React.Component{
    render(){
        return(
            <div>
                <h3>1st comppnent</h3>
                <App2/>
            </div>
        )
    }
}
class App2 extends React.Component{
    render(){
        return(
            <div>
                <h3>2nd comppnent</h3>
                <App3/>
            </div>
        )
    }
}
class App3 extends React.Component{
    render(){
        return(
            <div>
                <h3>3rd comppnent</h3>
                <App4/>
            </div>
        )
    }
}
class App4 extends React.Component{
    render(){
        return(
            <div>
                <h3>4th comppnent</h3>
            </div>
        )
    }
}
export default App1;

