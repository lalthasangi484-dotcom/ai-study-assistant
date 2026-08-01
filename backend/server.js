const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/summarize", (req, res) => {

    const notes = req.body.notes;

    const summary = notes
        .split(".")
        .slice(0, 3)
        .join(".");

    res.json({
        summary: summary
    });

});

app.post("/quiz", (req, res) => {

    res.json({
        question: "What is Artificial Intelligence?",
        options: [
            "Database",
            "Operating System",
            "Simulation of Human Intelligence",
            "Programming Language"
        ],
        answer: "Simulation of Human Intelligence"
    });

});
app.post("/flashcards", (req, res) => {

    res.json({
        front: "What is Artificial Intelligence?",
        back: "Artificial Intelligence is the simulation of human intelligence by machines."
    });

});
app.listen(3000, () => {
    console.log("Server Running on Port 3000");
});