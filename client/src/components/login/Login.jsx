import { useState } from "react";
import { useNavigate } from "react-router-dom"

function Login() {

    const [password, setPassword] = useState("");
    const navigate = useNavigate()

    function handleChange(e) {
        setPassword(e.target.value);
    }

    async function goToComplainPage() {
        try {
            const res = await fetch("http://localhost:3000/password", {
                method: "post",
                headers: {
                    "Content-Type": "application/json",
                    'Access-Control-Allow-Origin': '*',
                },
                body: JSON.stringify({ password }),
            });

            const data = await res.json();
            const { isGood, getToken } = data
            console.log(isGood, getToken);

            if (isGood) {
                localStorage.setItem("token", getToken)
                navigate("/compliant")
            } else {
                navigate("/wrong_password")
            }
        } catch (error) {
            console.log("the problem is in post password", error);
        }
    }

    return (
        <div id="login">
            <h2>Admin only</h2>
            <label htmlFor="password">password: </label>
            <input type="password" name='password' id='password' onChange={handleChange} />
            <br /><br />
            <button onClick={goToComplainPage}>enter to admin</button>
        </div>
    )
}

export default Login
