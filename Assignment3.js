//1

const express = require("express");
const fs = require("fs");

const app = express();

const port = 3000;

const FILE = "hassan.json";

const parseData = (req, res, next) => {
  req.body = "";
  req.on("data", (chunk) => {
    req.body = req.body + chunk;
  });
  req.on("end", () => {
    try {
      req.body = JSON.parse(req.body);
      next();
    } catch (e) {
      return res.status(400).json({ message: "Invalid JSON" });
    }
  });
};

// app.post("/user", parseData, (req, res) => {
//   const { name, email } = req.body;

//   if (!name || !email) {
//     return res.status(400).json({ message: "name and email are required" });
//   }

//   const users = JSON.parse(fs.readFileSync("hassan.json", "utf8"));

//   if (users[email]) {
//     return res.status(409).json({ message: "Email already exists" });
//   }

//   users[email] = { name, email };
//   fs.writeFileSync("hassan.json", JSON.stringify(users, null, 2));

//   return res.status(201).json({ message: "User added successfully" });
// });

// app.listen(port, () => {
//   console.log("server is running", port);
// });

// 2

// const express = require("express");
// const fs = require("fs");
// const { get } = require("http");

// const app = express();

// const port = 3000;
// const FILE = "hassan.json";

// app.use(express.json());

// app.patch("/user/:id", (req, res) => {
//   const { id } = req.params;
//   const { name, age, email } = req.body;

//   const content = fs.readFileSync(FILE, "utf8");
//   const users = content ? JSON.parse(content) : {};

//   if (!users[id]) {
//     return res.status(404).json({ message: "User not found" });
//   }

//   if (email) {
//     for (const key in users) {
//       if (users[key].email === email && key !== id) {
//         return res.status(409).json({ message: "Email already exists" });
//       }
//     }
//   }

//   if (name) users[id].name = name;
//   if (age) users[id].age = age;
//   if (email) users[id].email = email;

//   fs.writeFileSync(FILE, JSON.stringify(users, null, 2));

//   return res.status(200).json({ message: "User updated successfully", user: users[id] });
// });

// app.listen(port, () => {
//   console.log("server is running", port);
// });

// 3.
// app.delete("/user{/:id"}, (req, res) => {
//   const id = req.params.id;

//   if (!id) {
//     return res.status(400).json({ message: "id is required (in params or body)" });
//   }

//   const content = fs.readFileSync(FILE, "utf8");
//   const users = content ? JSON.parse(content) : {};

//   if (!users[id]) {
//     return res.status(404).json({ message: "User not found" });
//   }

//   delete users[id];
//   fs.writeFileSync(FILE, JSON.stringify(users, null, 2));

//   return res.status(200).json({ message: "User deleted successfully" });
// });

//4
// app.get("/user/:name",(req, res, next) => {
//     return res.json({params: req.params});
// });

// app.listen(port,() => {
//     console.log("server is running", port);    
// })

//5

app.get("/user", (req, res) => {
  const name = req.body?.name;

  if (!name) {
    return res.status(400).json({ message: "name is required in the body" });
  }

  const content = fs.readFileSync(FILE, "utf8");
  const users = content ? JSON.parse(content) : {};

  for (const key in users) {
    if (users[key].name === name) {
      return res.status(200).json(users[key]);
    }
  }

  return res.status(404).json({ message: "User not found" });
});