import { useState } from "react";
import { useNavigate } from "react-router-dom"

function Login() {

    const [password, setPassword] = useState("");
    const navigate = useNavigate()

    function handleChange(e) {
        setPassword(e.target.value);
        console.log(password);
    }

    function goToComplainPage(){
        navigate("/wrong_password")
    }

    // async function getAllData() {
    //     try {
    //         const res = await fetch("http://localhost:3000/post", {
    //             method: "post",
    //             headers: {
    //                 "Content-Type": "application/json",
    //                 'Access-Control-Allow-Origin': '*',
    //             },
    //             body: JSON.stringify({password}),
    //         });
            
    //         const message = await res.json();
    //         console.log(message);
    //     } catch (error) {
    //         console.log(error);
    //     }
    // }

    return (
        <div id="login">
            <h2>Admin only</h2>
            <label htmlFor="password">password: </label>
            <input type="password" name='password' id='password' onChange={handleChange}/>
            <br /><br />
            <button onClick={goToComplainPage}>enter to admin</button>
        </div>
    )
}

export default Login
