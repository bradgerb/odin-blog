const express = require("express");
const app = express();
const cors = require('cors');
const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  "https://blog-api-frontend-reader.vercel.app",
  "https://blog-api-frontend-admin.vercel.app"
];
app.use(cors({
  origin: allowedOrigins,
  credentials: true
}));
app.use(express.json());
const adminPostRoutes = require("./routes/adminPostRoutes");
const publicPostRoutes = require("./routes/publicPostRoutes");
const authenticationRoutes = require("./routes/authenticationRoutes");
const userRoutes = require("./routes/userRoutes");

app.use("/posts", publicPostRoutes);
app.use("/admin/posts", adminPostRoutes);
app.use("/auth", authenticationRoutes);
app.use("/users", userRoutes)

const PORT = 3000;
app.listen(3000, (error) => {
  if (error) {
    throw error;
  }
  console.log(`Odin blog - listening on port ${PORT}!`);
});