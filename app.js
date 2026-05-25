import express from "express";
const app = express();
export default app;

import employees from "#db/employees";
import employeeRouter from "./employees.js";

app.use(express.json());

app.use("/employees", employeeRouter);

app.get("/", (req, res) => {
  res.send("Hello employees!");
});

app.use((err, req, res, next) => {
  res.status(400).send("Internal Server Error");
})