import User from "../models/User.js";

export const register = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;
        // creating a new user 
        const user = await User.create({ name, email, password, role });
        // generate token
        const token = user.getSignedJwtToken();
        res.status(201).json({ success: true, token })
    } catch (error) {
        res.status(400).json({ success: false, error: error.message })
    }
}

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if(!email || !password) {
            return res.status(400).json({ error: 'Please provide email and password both' });
        }
        // we defined 'select: false' in model, so we must explicitly ask for password here
        const user = await User.findOne({ email }).select('+password');

        // Check if password matches (using the method we made in model)
        const isMatch = await user.matchPassword(password);
        if(!isMatch) {
            return res.status(401).json({ error: 'Invalid credentials' })
        }
        const token = user.getSignedJwtToken();
        res.status(200).json({ success: true, token })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

export const getMe = async (req, res) => {
    const user = await User.findById(req.user.id);
    res.sttaus(200).json({success: true, data: user})
}