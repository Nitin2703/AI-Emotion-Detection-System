const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const { spawn } = require("child_process");

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.post("/detect", (req, res) => {

    const python = spawn("python", ["../ai/emotion.py"]);

    python.stdout.on("data", (data) => {
        res.json({
            emotion: data.toString()
        });
    });

});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});