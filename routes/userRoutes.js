const express = require("express");
const router = express.Router();
const { query } = require("../config/database");

// GET /user - Display all users
router.get("/", async (req, res, next) => {
  try {
    const q = `SELECT * FROM user`;
    const allUser = await query(q);
    res.render("showusers.ejs", { allUser });
  } catch (err) {
    next(err);
  }
});

// GET /user/new - Show create user form
router.get("/new", (req, res) => {
  res.render("newUser.ejs");
});

// POST /user - Create a new user
router.post("/", async (req, res, next) => {
  try {
    const { id, username, email, password } = req.body;
    const newUser = [id, username, email, password];
    const q = `INSERT INTO user(id, username, email, password) VALUES(?, ?, ?, ?)`;
    await query(q, newUser);
    res.redirect("/user");
  } catch (err) {
    next(err);
  }
});

// GET /user/:id/edit - Show edit user form
router.get("/:id/edit", async (req, res, next) => {
  try {
    const { id } = req.params;
    const q = `SELECT * FROM user WHERE id = ?`;
    const result = await query(q, [id]);
    if (result.length === 0) {
      return res.status(404).render("error.ejs", { 
        message: "User not found",
        statusCode: 404 
      });
    }
    const user = result[0];
    res.render("editUser.ejs", { user });
  } catch (err) {
    next(err);
  }
});

// PATCH /user/:id - Update user username
router.patch("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const { password: editPassword, username } = req.body;
    const q = `SELECT * FROM user WHERE id = ?`;
    const result = await query(q, [id]);
    
    if (result.length === 0) {
      return res.status(404).render("error.ejs", { 
        message: "User not found",
        statusCode: 404 
      });
    }
    
    if (result[0].password !== editPassword) {
      return res.status(401).render("error.ejs", { 
        message: "Wrong password",
        statusCode: 401 
      });
    }
    
    const updateQ = `UPDATE user SET username = ? WHERE id = ?`;
    await query(updateQ, [username, id]);
    res.redirect("/user");
  } catch (err) {
    next(err);
  }
});

// GET /user/:id/delete - Show delete confirmation
router.get("/:id/delete", async (req, res, next) => {
  try {
    const { id } = req.params;
    const q = `SELECT * FROM user WHERE id = ?`;
    const result = await query(q, [id]);
    
    if (result.length === 0) {
      return res.status(404).render("error.ejs", { 
        message: "User not found",
        statusCode: 404 
      });
    }
    
    const user = result[0];
    res.render("deleteuser.ejs", { user });
  } catch (err) {
    next(err);
  }
});

// DELETE /user/:id - Delete user
router.delete("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const { password: delPassword } = req.body;
    const q = `SELECT * FROM user WHERE id = ?`;
    const result = await query(q, [id]);
    
    if (result.length === 0) {
      return res.status(404).render("error.ejs", { 
        message: "User not found",
        statusCode: 404 
      });
    }
    
    if (result[0].password !== delPassword) {
      return res.status(401).render("error.ejs", { 
        message: "Please enter correct password",
        statusCode: 401 
      });
    }
    
    const deleteQ = `DELETE FROM user WHERE id = ?`;
    await query(deleteQ, [id]);
    res.redirect("/user");
  } catch (err) {
    next(err);
  }
});

module.exports = router;

