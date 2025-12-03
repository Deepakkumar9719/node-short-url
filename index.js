const express = require("express");
const app = express();
const webRoutes = require("./routes/web");
const path = require("path");

const expressLayouts = require("express-ejs-layouts");

// Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// EJS setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// DEFAULT LAYOUT set karo
app.set("layout", "layout");

// Public folder
app.use(express.static("public"));


// Routes
app.use("/", webRoutes);

// Server Start
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
