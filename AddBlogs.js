const express = require("express");

const app = express();
app.use(express.json());
const blogs = [];

app.get("/", (req, resp) => {
  let html = `
    <html>
    <head>
        <title>Blog Home</title>
        <style>
            body{
                font-family: Arial;
                margin:40px;
                background:#f4f4f4;
            }

            h1{
                color:#333;
            }

            .blog{
                background:white;
                padding:15px;
                margin-bottom:15px;
                border-radius:8px;
                box-shadow:0 2px 5px rgba(0,0,0,0.2);
            }
        </style>
    </head>
    <body>

        <h1>All Blog Posts</h1>
    `;
     if (blogs.length === 0) {
        html += "<p>No blog posts available.</p>";
    } else {

        blogs.forEach(blog => {
            html += `
            <div class="blog">
                <h2>${blog.title}</h2>
                <p>${blog.content}</p>
            </div>
            `;
        });

    }

    html += `
    </body>
    </html>
    `;

    resp.send(html);
});

app.post("/blogs", (req, resp) => {
  const { title, content } = req.body;

  if (!title || !content) {
    return resp.status(400).json({
      message: "Title and Content are required.",
    });
  }
  const blog = {
        id: blogs.length + 1,
        title,
        content
    };
       blogs.push(blog);

    resp.status(201).json({
        message: "Blog created successfully",
        blog
});
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
