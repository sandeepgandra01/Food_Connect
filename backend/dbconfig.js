import {connect} from 'mongoose';

export async function connectDb(dbUrl) {
    try{
        await connect(dbUrl);
        console.log("DB Connected");
        
    }catch(err){
        console.log(err.message);
    }
}