const express = require("express");
const app = express();
const cors = require("cors");
const nextVideosRoute = require("./routes/nextVideos");
const fullVideoDataRoute = require('./routes/videowithid')
const postVideoDetailsRoute = require('./routes/videos-details')
require('dotenv').config()
app.use(cors());
app.use(express.static("public"));


app.use(express.json());

app.get("/", function (req, res) {
  res.send(
    "Welcome to the backend api please use the appropriate routes to get the data"
  );
});

app.use("/nextvideos", nextVideosRoute);

app.use("/videos", fullVideoDataRoute);


app.use("/videosdetails", postVideoDetailsRoute);

app.listen(process.env.PORT, function () {
  console.log(`listening on port ${process.env.PORT}`);
});
