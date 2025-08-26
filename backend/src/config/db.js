import mongoose from 'mongoose'

export const mongoConnect=async()=> {
    try{
        await mongoose.connect(process.env.MONGODB_URL)
        
        //that can take a long time so we have to wait them

        console.log('MONGODB DATABASE HAS CONNECTED SUCESSFULLY')
    }
    catch(err){
     console.error('connecting data base is eror',err)
     process.exit(1)// 1 mean exit with faliure if value is 0 that mean sucess so now we're trying to cathc erro so i'll choose 1
    }
}