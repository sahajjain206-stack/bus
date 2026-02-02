const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let busLocation = {
  lat: null,
  lng: null
};

// home route (optional)
app.get("/", (req, res) => {
  res.send("🚌 Bus Tracker Server Running");
});

// PHONE sends GPS here
app.post("/update", (req, res) => {
  const { lat, lng } = req.body;

  if (lat && lng) {
    busLocation.lat = lat;
    busLocation.lng = lng;
    console.log("Updated location:", lat, lng);
    res.json({ success: true });
  } else {
    res.status(400).json({ error: "Invalid data" });
  }
});

// MAP reads GPS here
app.get("/location", (req, res) => {
  res.json(busLocation);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
