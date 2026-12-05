
import mongoose from "mongoose";
import dotenv from "dotenv";
import Student from "./models/Student.js";
import dns from "node:dns";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

dotenv.config();

mongoose.connect(process.env.MONGODB_URI)
    .then(async () => {
        console.log("MongoDB Connected Successfully");
        await startCRUD();
    })
    .catch((error) => {
        console.log("MongoDB Connection Failed:", error);
    });

// delete
async function startCRUD() {
    try {
        const deletedStudent = await Student.findOneAndDelete({
            name: "Sathish"
        });

        if (deletedStudent) {
            console.log("Student Deleted Successfully:");
            console.log(deletedStudent);
        } else {
            console.log("Student Not Found");
        }

    } catch (error) {
        console.log("CRUD Error:", error);
    }
}
