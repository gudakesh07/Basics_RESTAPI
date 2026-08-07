const express = require("express")
const users = require("./MOCK_DATA.json")
const app = express()
const fs = require("fs")
const PORT = 3000;

app.use(express.urlencoded({ extended: false }))

app.get("/api/users", (req, res) => {
  res.json(users)
})


app.get("/users", (req, res) => {
  const html = `
    <ul>
      ${users.map(user => `<li>${user.first_name}</li>`).join("")}
    </ul>
    `
  return res.send(html)
})

app.route("/api/users/:id")
  .get((req, res) => {
    const id = Number(req.params.id)

    const user = users.find((user) => user.id === id)

    return res.json(user)
  })
  .patch((req, res) => {
    const tobeUpdated = Number(req.params.id)
    const index = users.findIndex((user) => user.id === tobeUpdated)
    if (index === -1) {
      return res.status(404).json({
        message : "404 user not found."
      })
    }
    users[index] = {
      ...users[index],
      ...req.body
    }
    fs.writeFile("./MOCK_DATA.json", JSON.stringify(users), (err, data) => {
      if (err) {
        return res.status(404).json({
          message : "Error while writing the file"
        })
      }
      else{
        return res.status(201).json({
          status : `${index} User updated successfully`
        })
      }
    })
  })
  .delete((req, res) => {
    const tobeDeleted = Number(req.params.id);
    const index = users.findIndex((user) => user.id === tobeDeleted)
    if (index !== -1) {
      users.splice(index, 1)
    }
    fs.writeFile("./MOCK_DATA.json", JSON.stringify(users), (err, data) => {
      if (err) {
        return res.status(404).json({
          message : "Error while writing the file"
        })
      }
      return res.json({
        status : "Deleted SuccessFully"
      })
    })

  })

app.post("/api/users", (req, res) => {
  const body = req.body;
  users.push({ ...body, id: users.length + 1 })
  fs.writeFile("./MOCK_DATA.json", JSON.stringify(users), (err, data) => {
    return res.json({
      status: "Successful",
      id : users.length
    })
  })

})

app.listen(PORT, () => {
  console.log("Server is running on PORT 3000")
})
