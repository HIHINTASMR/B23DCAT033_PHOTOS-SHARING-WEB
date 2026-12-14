const express = require("express");
const app = express();
const cors = require("cors");
const dbConnect = require("./db/dbConnect");
const UserRouter = require("./routes/UserRouter");
const PhotoRouter = require("./routes/PhotoRouter");
const session = require("express-session");
const AdminRouter = require("./routes/AdminRouter");

dbConnect();


app.use(cors({ origin: "http://localhost:3000", credentials: true }));
app.use(express.json());
app.use(session({ secret: "photo-secret", resave: false, saveUninitialized: false }));
app.use("/user", UserRouter);
app.use("/admin", AdminRouter);
app.use("/", PhotoRouter);
app.use("/images", express.static(__dirname + "/images"));

app.get("/", (request, response) => {
  response.send({ message: "Hello from photo-sharing app API!" });
});

app.listen(8081, () => {
  console.log("server listening on port 8081");
});
