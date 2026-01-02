const express = require("express");
const  cors = require("cors");
const db = require("./mongodb/db"); 
const userRouter = require("./routes/users");

const app = express(); // ✅ app must come BEFORE app.use

app.use(express.json());

app.use(cors());

app.use(
  cors({
    origin: ["http://localhost:3000", "http://localhost:3001"],
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);

// routes
app.use("/api/users", userRouter);

// test route
app.get("/", (req, res) => {
  res.send("Backend is working");
});

app.listen(8000, () => {
  console.log("Server listening on http://localhost:8000");
});
