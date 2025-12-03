import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Please add a name"],
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    role: {
        type: String,
        enum: ["User", "Admin"],
        default: "User"
    },
    age: {
        type: Number,
        min: 18
    }
}, {
    timestamps: true          // automatically adds 'createdat' and 'updatedat'
});

export default mongoose.model('User', userSchema);