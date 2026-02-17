import express from "express";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

app.post("/post", (req, res) => {
    try {
        const getBody = req.body
        console.log(getBody);
        res.json({})
    } catch (error) {
        console.log(error);
    }

})
app.listen(3000, () => {
    console.log("the server is ready: ");
})