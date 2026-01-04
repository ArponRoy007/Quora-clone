const express = require("express");
const app = express();
const PORT = 8080;

const path = require("path");

const { v4: uuidv4 } = require("uuid");
const methodOverride = require("method-override");
app.use(methodOverride("_method"));


app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

let posts = [
  {
    id: uuidv4(),
    username: "Arpon",
    content: "I love coding..",
  },
  {
    id: uuidv4(),
    username: "Partho",
    content: "I love singing..",
  },
  {
    id: uuidv4(),
    username: "Arko",
    content: "I love politics..",
  },
];

app.get("/post", (req, res) => {
  res.render("index.ejs", { posts });
});

app.get("/post/new", (req, res) => {
  res.render("new.ejs");
});

app.post("/posts", (req, res) => {
  let { username, content } = req.body;
  let id = uuidv4();
  posts.push({ id, username, content });
  res.redirect("/post");
});

app.get("/posts/:id", (req, res) => {
  let { id } = req.params;
  let post = posts.find((p) => id === p.id);
  console.log(post);
  res.render("show.ejs", { post });
});

app.patch("/posts/:id", (req, res) => {
  let { id } = req.params;
  let newCon = req.body.content;
  let post = posts.find(p => p.id === id);
  if (!post) {
    return res.status(404).send("Post not found");
  }
  post.content = newCon;
  console.log(post);
  res.redirect("/post");
});

app.get("/posts/:id/edit", (req, res) => {
  let { id } = req.params;
  let post = posts.find(p => p.id === id);
  if (!post) {
    return res.status(404).send("Post not found");
  }
  res.render("edit.ejs", { post });
});

app.delete("/posts/:id", (req, res) => {
  let { id } = req.params;
  posts = posts.filter((p) => p.id !== id);
  res.redirect("/post");
});


app.listen(PORT, () => {
  console.log(`Server running in ${PORT}`);
});
