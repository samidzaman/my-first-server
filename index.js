const express = require('express')
const app =  express()
const cors = require('cors')
const port = 5000

app.use(cors())
app.use(express.json())

app.get('/', (req, res)=>{
  res.send('This is my first backend serverrrrrrrrr')
})

const user = [
    {id:1, name: 'samid', email:'samid@gmail.com'},
    {id:2, name: 'samid2', email:'samid2@gmail.com'},
    {id:3, name: 'samid3', email:'samid3@gmail.com'},
    {id:4, name: 'samid4', email:'samid4@gmail.com'}
]

app.get('/user', (req, res)=>{
 res.send(user)
})

app.post('/user', (req, res)=>{
  console.log('user post method')
  console.log(req.body)
  const newuser = req.body ;
  newuser.id =user.length + 1;
  res.send(newuser)
})

app.listen(port, ()=>{
    console.log(`Get response in the port ${port}`)
})