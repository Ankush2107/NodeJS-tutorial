import User from "../models/User.js";
import asyncHandler from 'express-async-handler';

export const createUser = async (req, res) => {
    try {
        const newUSer = await User.create(req.body);
        res.status(201).json({ success: true, data: newUSer });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message })
    }
}

export const getUsers = asyncHandler(async(req, res) => {
    const users = await User.find();
    res.status(200).json({ success: true, count: users.length, data: users })
})

export const getUserById = asyncHandler(async (req, res) => {
    const user = await User.findById(req.params.id);
    if(!user) {
        return res.status(404);
        throw new Error("User not found!!!")
    }
    res.status(200).json({ success: true, data: user })
})

export const updateUser = async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });
        if(!user) {
            return res.status(404).json({success: false, message: "User not found"})
        }
        res.status(200).json({ success:true, data: user })
    } catch (error) {
        res.status(400).json({ success: false, error: error.message })
    }
}

export const deleteUser = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        if(!user) {
            return res.status(404).json({ success: false, message: "User not found" })
        }
        res.status(200).json({ success: true, message: "User deleted!!!" })
    } catch (error) {
        res.status(500).json({ success: false, error: error.message })
    }
}