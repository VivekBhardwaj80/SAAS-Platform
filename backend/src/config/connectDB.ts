import {connect} from 'mongoose'

const connectDB = async()=>{
    if(!process.env.MONGO_URI){
        console.log("MONGO_URI not provided")
        return
    }
    try {
        await connect(process.env.MONGO_URI)
        console.log("DB Connect")
    } catch (error) {
        console.error(`Database connection failed ${error}`)
        process.exit(1)
    }
}
export default connectDB
