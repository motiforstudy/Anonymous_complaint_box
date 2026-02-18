import mongoose from "mongoose";

const complaintSchema = new mongoose.Schema({
    category: String,
    message: String
});

export const Complaint = mongoose.model('Complaint', complaintSchema);