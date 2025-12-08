import mongoose from "mongoose";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        select: false        // When we query user, don't return the password field
    },
    role: {
        type: String,
        default: 'user'
    }
}, { timestamps: true });

// Middleware: Encrypt password before saving
// This runs automatically before .save() or .create()

userSchema.pre('save', async function(next) {
    // If the password wasn't changed
    if(!this.isModified('password')) {
        next();
    }
    // Generate a "salt" (random data to make the hash unique)
    const salt = await bcrypt.genSalt(10);
    // Hash password
    this.password = await bcrypt.hash(this.password, salt);
});

// Check if password matches
// We attach this function to the user object so we can call user.matchPassword()
userSchema.methods.matchPassword = async function(enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password)
}

// Generate JWT TOKEN
userSchema.methods.getSignedJwtToken = function() {
    // we hide the user id inside the token payload
    return jwt.sign({ id: this._id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRE
    })
}

export default mongoose.model('User', userSchema);