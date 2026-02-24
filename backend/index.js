import express from 'express';
import { config } from 'dotenv';
import { connectDb } from './dbconfig.js';
import { donorroute } from './routes/donorroutes.js';
import { ngorouter } from './routes/ngoroutes.js';
import donationRoutes from './routes/donationRoutes.js';
import { errorHandler } from './middleware.js';
import path from 'path';
import cors from 'cors';
import adminrouter from './routes/adminRoutes.js';

config();

console.log("EMAIL_USER:", process.env.EMAIL_USER);
console.log("EMAIL_PASS:", process.env.EMAIL_PASS);

const app = express();

app.use(cors({
    origin: "http://localhost:3000",
    credentials: true
}));

app.use(express.json());

const port = process.env.PORT || 3002;
const dbUrl = process.env.DB_URL;


app.use('/donor', donorroute);
app.use('/ngo', ngorouter);
app.use('/donation', donationRoutes);
app.use("/uploads", express.static("uploads"));
app.use("/admin",adminrouter);

connectDb(dbUrl)
.then(()=>{
    app.listen(port,()=>{
        console.log(`server connected at ${port}`)
    })
})
.catch((err)=>{
    console.log(err.message)
});
