import { useState } from "react";

function ComplainDetail() {

    const [complaint, setComplaint] = useState("");

    function handleChange(e) {
        setComplaint(e.target.value);
    }

    async function addComplaint() {
        try {
            const res = await fetch("http://localhost:3000/post", {
                method: "post",
                headers: {
                    "Content-Type": "application/json",
                    'Access-Control-Allow-Origin': '*',
                },
                body: JSON.stringify({complaint}),
            });
            
            const message = await res.json();
            console.log(message);
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <div>
            <h1>Send anonymous complaint</h1>
            <label htmlFor="category">Complaint category:</label>
            <select name="category" id="category">
                <option value="food">food</option>
                <option value="residence">residence</option>
                <option value="reaching">reaching</option>
                <option value="command">command</option>
            </select>
            <p>complaint content:</p>
            <input type="text" value={complaint} placeholder='write your complaint:' onChange={handleChange} />
            <br /> <br />
            <button onClick={addComplaint}>Send</button>
        </div>
    )
}

export default ComplainDetail
