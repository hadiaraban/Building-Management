const express = require("express");
const app = express();
const authRoutes = require("./routes/auth");
const buildingRoutes = require("./routes/buildings");
const unitRoutes = require('./routes/units');
const buildingExpensesRoutes = require('./routes/buildingExpenses');
const reportsRoutes = require('./routes/reports');

app.use(express.json());


app.use("/api/auth", authRoutes);
app.use("/api/buildings", buildingRoutes);
app.use('/api/units', unitRoutes);
app.use('/api/building-expenses', buildingExpensesRoutes);
app.use('/api/reports', reportsRoutes);
app.use('/api/buildings/:buildingId/units', unitRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
