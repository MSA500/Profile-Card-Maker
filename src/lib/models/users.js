const { default: mongoose } = require("mongoose");

const UserModel = new mongoose.Schema({
    name: { type: String },
    username: { type: String, required: true, unique: true },
    imageURL: { type: String },
    likes: { type: String },
    saves: { type: String },
    friends: { type: String },
    password: { type: String, required: true },
})


export const User = mongoose.models.User || mongoose.model("User", UserModel);