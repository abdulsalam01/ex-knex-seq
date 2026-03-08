const express = require('express')
const app = express()
const port = 3010
const postRouter = require('./routes/post.router');

app.use(express.json()); // middleware untuk parsing json

// endpoint alamatnya di /, method nya get.
app.get('/sapaan', (req, res) => { // request itu input, response output
  res.send('hello, world')
})

app.use("/api/posts", postRouter);

// running aplikasi
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})