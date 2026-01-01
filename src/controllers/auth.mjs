import bcrypt from "bcrypt";
import User from "../models/userModel.mjs";
import jwt from "jsonwebtoken";


// Register user
export const register = async (req, res) => {
    try{
        const {name, email, password} = req.body;

        const existingUser = await User.findOne({email});

        if(existingUser){
            return res.status(409).json({msg: "Email already registered"});
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await User.create({
            name,
            email,
            password: hashedPassword,
            role: "user"
        });

        res.status(201).json({msg: "User registered"});
    }catch(err){
        res.status(500).json({msg: "Server error"});
    }
};


// Login user

export const login = async (req, res) => {
    try{
        const {email, password} = req.body;

        const user = await User.findOne({email});

        if(!user){
            return register.status(404).json({msg: "User not found"});
        }

        const isPasswordMatch = await bcrypt.compare(password, user.password);

        if(!isPasswordMatch){
            return res.status(401).json({msg: "Invalid credentials"});
        }

        const accessToken = jwt.sign(
            {
                userId: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "15m"
            }
        );

        const refreshToken = jwt.sign(
            {
                userId: user._id,
                role: user.role
            },
            process.env.JWT_REFRESH_SECRET,
            {
                expiresIn: "7d"
            }
        )

        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: false,
            sameSite: "strict"
        });

        res.status(200).json({msg: "Login successful", accessToken});
    }catch(err){
        res.status(500).json({msg: "Server error"});
    }
};

export const refreshAccessToken = async (req, res) => {
    const refreshToken = req.cookies.refreshToken;

    if(!refreshToken){
        return res.status(401).json({msg: "No refresh token"});
    }

    try{
        const decoded = jwt.verify(
            refreshToken,
            process.env.JWT_REFRESH_SECRET
        );

        const user = await User.findById(decoded.userId).select("role");
        
        if (!user) {
            return res.status(401).json({ msg: "User not found"});
        }

        const newAccessToken = jwt.sign(
            {userId: decoded.userId, role: user.role},
            process.env.JWT_SECRET,
            {expiresIn: "15m"}
        );

        res.json({newAccessToken: newAccessToken});
    }catch(err){
        res.status(403).json({msg: "Invalid refresh token"});
    }
};

export const logout = (req, res) => {
    res.clearCookie("refreshToken", {
        httpOnly: true,
        sameSite: "strict"
    });

    res.status(200).json({msg: "Logged out successfully"});
};