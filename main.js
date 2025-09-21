const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.static(__dirname)); // serve static files like index.html

// Connect to MongoDB
mongoose.connect("Use your own Mongodb url port", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
    .then(() => console.log("✅ Connected to MongoDB"))
    .catch(err => console.error("❌ MongoDB connection error:", err));

// Employee Schema
const employeeSchema = new mongoose.Schema({
    name: String,
    salary: Number,
    language: String,
    city: String,
    isManager: Boolean
});

const Employee = mongoose.model("Employee", employeeSchema);

// Generate 10 unique employees
function generateDummyEmployees() {
    const names = ["Farhan", "Ayesha", "John", "Emily", "Miranda", "Sofia", "Liam", "Mia", "Noah", "Olivia"];
    const languages = ["Python", "JavaScript", "Java", "C++", "Go", "Ruby"];
    const cities = ["Miami", "New York", "Los Angeles", "Chicago", "Houston", "Seattle"];

    const shuffledNames = names.sort(() => 0.5 - Math.random());

    const employees = [];
    for (let i = 0; i < 10; i++) {
        employees.push({
            name: shuffledNames[i],
            salary: Math.floor(Math.random() * 90000000) + 1000000,
            language: languages[Math.floor(Math.random() * languages.length)],
            city: cities[Math.floor(Math.random() * cities.length)],
            isManager: Math.random() < 0.5
        });
    }
    return employees;
}

// Route to generate data
app.post("/generate-data", async (req, res) => {
    try {
        await Employee.deleteMany({});
        const employees = generateDummyEmployees();
        await Employee.insertMany(employees);
        res.status(200).json({ message: "10 employees added!", data: employees });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error generating data" });
    }
});

// Start server
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
