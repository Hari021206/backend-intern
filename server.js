const express =
require("express");

const cors =
require("cors");

const dotenv =
require("dotenv");

const connectDB =
require("./config/db");

const simulationRoutes =
require("./routes/simulationRoutes");

const errorHandler =
require("./middleware/errorMiddleware");

// ENV Config

dotenv.config();

// Database

connectDB();

const app = express();

// Middleware

app.use(cors());

app.use(express.json());

// Routes

app.use(

  "/api/simulations",

  simulationRoutes
);

// Error Middleware

app.use(errorHandler);

// Port

const PORT =
process.env.PORT || 3100;

// Server

app.listen(PORT, () => {

  console.log(

    `Server Running On Port ${PORT}`

  );
});