import { useNavigate } from "react-router-dom"

function WrongLogin() {

    const navigate = useNavigate()

    function goToComplaintPage(){
        navigate("/compliant")
    }

    return (
        <div>
            <h2>enter to admin mode</h2>
            <label htmlFor="password">password: </label>
            <input type="password" name='password' id='password'/>
            <br /><br />
            <button onClick={goToComplaintPage}>connect</button>
        </div>
    )
}

export default WrongLogin
