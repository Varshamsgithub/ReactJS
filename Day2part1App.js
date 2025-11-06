
//implementing html in js

function App(){
    return(
        <div>
            <h1>hello</h1>
        </div>
    )
}
export default App;


//implementing css in react js

//Inline css -- <h1 style={{width:100px,color:20px}}>hey</h1>
import "./index.css"

function App(){
    return(
        <div>
            <h1 style={{color:"blue",textAlign:"center"}}>implementing css</h1>
            <table>
                <thead>
                    <tr>
                        <th>Sno</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Salary</th>
                        <th>City</th>
                        <th>Contact</th>

                    </tr>

                </thead>
                <tbody>
                    <tr>
                        <td>1</td>
                        <td>Varsha</td>
                        <td>varsha@gmail.com</td>
                        <td>54321</td>
                        <td>Bangalore</td>
                        <td>9876543210</td>
                    </tr>
                    <tr>
                        <td>2</td>
                        <td>Varsha</td>
                        <td>varsha@gmail.com</td>
                        <td>54321</td>
                        <td>Bangalore</td>
                        <td>9876543210</td>
                    </tr>
                    <tr>
                        <td>3</td>
                        <td>Varsha</td>
                        <td>varsha@gmail.com</td>
                        <td>54321</td>
                        <td>Bangalore</td>
                        <td>9876543210</td>
                    </tr>
                    <tr>
                        <td>4</td>
                        <td>Varsha</td>
                        <td>varsha@gmail.com</td>
                        <td>54321</td>
                        <td>Bangalore</td>
                        <td>9876543210</td>
                    </tr>
                    <tr>
                        <td>5</td>
                        <td>Varsha</td>
                        <td>varsha@gmail.com</td>
                        <td>54321</td>
                        <td>Bangalore</td>
                        <td>9876543210</td>
                    </tr>
                </tbody>
            </table>
        </div>
    )
}
export default App;
