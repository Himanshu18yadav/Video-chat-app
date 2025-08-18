import mongoose from 'mongoose'

export const connectDb=async()=>{
    try {
        const conn=await mongoose.connect(process.env.Mongodb_Uri)
        console.log(`mongodb connection is built${conn}`)

        
    } catch (error) {
        console.log(error)
    }
}