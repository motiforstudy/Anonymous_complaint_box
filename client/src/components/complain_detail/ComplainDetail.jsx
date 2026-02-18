import { useState } from "react";

function ComplainDetail() {

    const [message, setMessage] = useState("");
    const [category, setCategory] = useState("food");
    const [isGoodComplaint, setIsGoodComplaint] = useState(false)

    function handleChange(e) {
        setMessage(e.target.value);
    }

    function handleChangeOnCategory(e){
        setCategory(e.target.value)
    }

    async function addComplaint() {
        try {
            const res = await fetch("http://localhost:3000/post", {
                method: "post",
                headers: {
                    "Content-Type": "application/json",
                    'Access-Control-Allow-Origin': '*',
                },
                body: JSON.stringify({ category, message})
            });
            setIsGoodComplaint(true)
            const data = await res.json();
        } catch (error) {
            console.log("the problem is in post fetch", error);
        }
    }

    return (
        <div>
            <h1>Send anonymous complaint</h1>
            <label htmlFor="category">Complaint category:</label>
            <select name="category" id="category" defaultValue="food" onChange={handleChangeOnCategory}>
                <option value="food">food</option>
                <option value="residence">residence</option>
                <option value="reaching">reaching</option>
                <option value="command">command</option>
            </select>
            <p>complaint content:</p>
            <input type="text" value={message} placeholder='write your complaint:' onChange={handleChange} />
            <br /> <br />
            <button onClick={addComplaint}>Send</button>
            {isGoodComplaint && <p>the complaint send succesfully</p>}
        </div>
    )
}

export default ComplainDetail
