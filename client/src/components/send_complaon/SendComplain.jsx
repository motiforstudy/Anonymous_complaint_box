import { useNavigate } from "react-router-dom"

function SendComplain() {

    const navigate = useNavigate()

    function linkToComplainBox(){
        navigate ("/submit_complain")
    }

    return (
        <div id="send_complaint">
            <h1>Anonymous complaint box</h1>
            <p>send an anonymous complaint</p>
            <button onClick={linkToComplainBox}>Send complain</button>
        </div>
    )
}

export default SendComplain
