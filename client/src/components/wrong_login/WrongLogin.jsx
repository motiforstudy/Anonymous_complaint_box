import { useState } from "react";
import { useNavigate } from "react-router-dom"

function WrongLogin() {

    const navigate = useNavigate()
    const [password, setPassword] = useState("");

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
            }
        } catch (error) {
            console.log("the problem is in post password", error);
        }
    }

    return (
        <div>
            <h2>enter to admin mode</h2>
            <label htmlFor="password">password: </label>
            <input type="password" name='password' id='password' onChange={handleChange}/>
            <br /><br />
            <button onClick={goToComplainPage}>connect</button>
            <p>the password is not correct</p>
        </div>
    )
}

export default WrongLogin
