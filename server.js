const express = require('express')
const app = express()
const port = 3000

app.use(express.json())

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url} - ${new Date()}`);
  next();
});

// app.use((req, res, next) => {
//   console.log("Hello i am a middleware function");
//   next();
// });

// app.post('/echo', (req, res) => {
//   res.json({User: req.body})
// //   console.log(req.body)
// });


// app.get('/', (req, res) => {
//   res.send('Hello My Name Is Auwal Muhammad Ubali!')
// })

// Id Parameter: To get a specific resource by id.

// app.get('/user/:id', (req, res) => {
// const id = req.params.id;
// console.log(id)
//   res.send(id)
// })

// Query Parameters: To search for something.

app.get('/search', (req, res) => {
  const query = req.query.query;
  console.log(query)
  res.send(query)
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
