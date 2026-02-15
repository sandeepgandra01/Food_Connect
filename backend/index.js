import express from 'express';
import { config } from 'dotenv';
import { connectDb } from './dbconfig.js';
import { donorroute } from './routes/donorroutes.js';
import cors from 'cors'
import { ngorouter } from './routes/ngoroutes.js';

const app = express();
config(); 
app.use(cors({
    origin: "http://localhost:3000",
    credentials: true
}))
app.use(express.json())
const port = process.env.PORT || 3002;
const dbUrl = process.env.DB_URL;

app.use('/donor',donorroute)

app.use('/ngo',ngorouter)

connectDb(dbUrl)
.then(()=>{
    app.listen(port,()=>{
        console.log(`server connected at ${port}`)
    })
})
.catch((err)=>{
    console.log(err.message)
})