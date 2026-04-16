// import mongoose from "mongoose";

// const dataBase = async () => {
//     try {
//         await mongoose.connect(process.env.MONGO_URI);
//         console.log('MongoDB connected successfully');
//     } catch (err) {
//         console.error('MongoDB connection error:', err.message);
//         process.exit(1);
//     }
// };

// export default dataBase;

import mongoose from "mongoose";

const dataBase = async () => {
    try {
       
        await mongoose.connect(process.env.MONGO_URI, {
            family: 4,              
            serverSelectionTimeoutMS: 5000, 
            autoIndex: true,        
        });
        console.log('MongoDB connected successfully');
    } catch (err) {
        console.error('MongoDB connection error:', err.message);
        process.exit(1);
    }
};

export default dataBase;