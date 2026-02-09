require("dotenv").config();
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const connectDB = require("./config/db");

const app = express();
connectDB();

app.use(cors({
  origin: "http://localhost:3000",
  credentials: true, 
}));
app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/plans", require("./routes/plan.routes"));
app.use("/api/subscriptions", require("./routes/subscription.routes"));
app.use("/api/admin", require("./routes/admin.routes"));

app.use("/api/users/status", require("./routes/admin.routes"));

const PORT = process.env.PORT || 5001;
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
