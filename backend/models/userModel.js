import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String,required: true }, // fixed "requried" typo
  email: { type: String,required: true,unique: true },
  password: { type: String,required:true },
  cartData: { type: Object,default:{} }
}, { minimize: false });

// fixed variable name from "userScheme" to "userSchema"
const userModel = mongoose.models.user || mongoose.model("user",userSchema);

export default userModel;
