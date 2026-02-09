const express = require('express')
const cors = require('cors')
const app = express();
const employeeRoutes =  require('./src/routes/emproutes.js');

app.use(cors());
app.use(express.json());
app.use('/employees',employeeRoutes );
// app.get('/',(req,res)=>{
//     res.send('Hello World')
// })

const PORT = 5000
app.listen(PORT,() => {
    console.log("Server is listening to port " + PORT)
})