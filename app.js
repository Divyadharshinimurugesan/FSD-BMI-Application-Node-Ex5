const express = require("express")
const bodyParser = require("body-parser")

const app = express()

app.use(bodyParser.urlencoded({ extended: true }))

app.get("/", function(req, res) {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>BMI Calculator</title>
            <style>
                body {
                    background-color: #ffe5b4;
                    font-family: Arial;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    height: 100vh;
                }
                .box {
                    background-color: white;
                    padding: 30px;
                    border-radius: 10px;
                    text-align: center;
                    width: 300px;
                }
                input {
                    width: 90%;
                    padding: 8px;
                    margin: 8px 0;
                }
                button {
                    padding: 8px 15px;
                    background-color: orange;
                    border: none;
                    color: white;
                    cursor: pointer;
                }
            </style>
        </head>
        <body>
            <div class="box">
                <h2>BMI Calculator</h2>
                <form action="/bmicalculator" method="post">
                    <input type="text" name="name" placeholder="Enter Name" required>
                    <input type="text" name="height" placeholder="Height (meters)" required>
                    <input type="text" name="weight" placeholder="Weight (kg)" required>
                    <br>
                    <button type="submit">Calculate</button>
                </form>
            </div>
        </body>
        </html>
    `)
})

app.post("/bmicalculator", function(req, res) {
    var height = parseFloat(req.body.height)
    var weight = parseFloat(req.body.weight)

    var bmi = weight / (height * height)

    var category = ""

    if (bmi < 18.5) {
        category = "Underweight"
    } else if (bmi < 25) {
        category = "Normal"
    } else if (bmi < 30) {
        category = "Overweight"
    } else {
        category = "Obese"
    }

    res.send(`
        <body style="background-color:#ffe5b4; font-family:Arial; display:flex; justify-content:center; align-items:center; height:100vh;">
            <div style="background:white; padding:30px; border-radius:10px; text-align:center; width:300px;">
                <h2>Your Result</h2>
                <p><b>BMI:</b> ${bmi.toFixed(2)}</p>
                <p><b>Category:</b> ${category}</p>
                <a href="/" style="text-decoration:none; color:orange;">Go Back</a>
            </div>
        </body>
    `)
})

app.listen(3000, function() {
    console.log("Server running on port 3000")
})