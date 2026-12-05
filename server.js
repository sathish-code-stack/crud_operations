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

// create-operation
// async function startCRUD() {
//     try {
//         const newStudent = await Student.create({
//             name: "Sathish",
//             age: 22,
//             course: "Full Stack Development",
//             status: "Active"
//         });
//         console.log("Student Created Successfully:");
//         console.log(newStudent);
//     } catch (error) {
//         console.log("CRUD Error:", error);
//     }
// }

// read-operation 
// async function startCRUD() {
//     try {
//         const students = await Student.find();
//         console.log("All Student Records:");
//         console.log(students);
//     } catch (error) {
//         console.log("CRUD Error:", error);
//     }
// }

// update-operation 
// async function startCRUD() {
//     try {
//         const updatedStudent = await Student.findOneAndUpdate(
//             { name: "Sathish" },
//             { status: "Completed" },
//             { new: true }
//         );
//         if (updatedStudent) {
//             console.log("Student Updated Successfully:");
//             console.log(updatedStudent);
//         } else {
//             console.log("Student Not Found");
//         }
//     } catch (error) {
//         console.log("CRUD Error:", error);
//     }
// }

// delete
async function startCRUD() {
    try {
        const deletedStudent = await Student.findOneAndDelete({
            name: "Sathish"
        });
        if (deletedStudent) {
            console.log("Student Deleted Successfully");
            console.log(deletedStudent);
        } else {
            console.log("Student Not Found");
        }
    } catch (error) {
        console.log("CRUD Error:", error);
    }
}
