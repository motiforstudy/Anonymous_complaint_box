import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import 'dotenv/config';
import connectMongo from "./connect_to_db/connect.js";
import { Complaint } from "./models/complaint_schema.js";

const app = express();
app.use(express.json());
app.use(cors());

const connection = await connectMongo();

app.post("/post", async (req, res) => {
    try {
        const { category, message } = req.body
        const complaint = new Complaint({ category, message });
        complaint.save();
        res.json({ message: "succes" })
    } catch (error) {
        console.log("the problem is in /post in the server", error);
    }

})

app.post("/password", (req, res) => {
    try {
        const adminPassword = process.env.ADMIN_PASSWORD;
        const { password } = req.body
        if (password === adminPassword) {
            const payload = { password: password }
            const secret = process.env.SECRET
            const token = jwt.sign(payload, secret, {
                expiresIn: "1h"
            })
            res.json({ isGood: true, getToken: token })
        } else {
            res.json({ isGood: false, getToken: undefined })
        }
    } catch (error) {
        console.log("the problem is in post password in the server: ", error);
    }
})

app.get("/get_data", async (req, res) => {
    try {
        const allComplaints = await Complaint.find({})
        res.json({ allComplaints })
    }
    catch (error) {
        console.log(error)
    }

})

app.listen(3000, () => {
    console.log("the server is ready: ");
})