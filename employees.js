import { Router } from "express";

import employees from "#db/employees";

const route = Router();

route.get("/", (req, res) => {
  res.send(employees);
})

route.get("/random", (req, res) => {
  const randomIndex = Math.floor(Math.random() * employees.length);
  res.send(employees[randomIndex]);
})

route.get("/:id", (req, res) => {
  const { id } = req.params;
  const employee = employees.find((e) => e.id === +id);
  if (!employee) {
    return res.status(404).send("Employee not found");
  }
  res.send(employee);
})

route.post("/", (req, res) => {
    const { name } = req.body;
    if(!name) {return res.status(400).send("Name is required");}
    const newEmployee = {
        id: employees.length + 1,
        name
    }
    employees.push(newEmployee);
    res.status(201).send(newEmployee);
})

export default route;