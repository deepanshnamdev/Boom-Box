import mongoose from "mongoose";
const connectDb = async () => {
  try {
    await mongoose.connect(process.env.Db_url, { dbName: "Boom-Box" });
    console.log("Data base is connected");
  } catch (error) {
    console.log(error);
  }
};

export default connectDb;
