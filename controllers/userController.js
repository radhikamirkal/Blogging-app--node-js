const bcrypt = require('bcrypt');
const base64 = require('base-64');
const User = require('../models/users');
const { response } = require('express');

const signup = (req, res) => {
    res.render('signup', {message: null});
}

const loginpage = (req, res) => {
    res.render('login', {message: null});
}

const register=async (req, res) => {
    try{
        console.log(req.body);

        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.render('signup', { message: "All fields are required" });
        }

        const existingUser = await User.findOne({ email });

        if(existingUser){
            return res.render('signup', { message: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            name,
            email,
            password: hashedPassword
        });

        newUser.save()
        .then(response => {
                     res.redirect('/login?message=User registered successfully');
        })
        .catch(err => {
            res.render('signup', {message: "User cannot be created" })
        })
    } catch(err){
        console.log("ERROR:", err);
        return res.render('signup', { message: "A server error occurred during registration" });
    }
};


const login= async (req, res) => {
    try {
        const { email, password } = req.body;
        const existingUser = await User.findOne({ email });
        if (!existingUser) {
            return res.render('login', { message: "User not registered, please try signup first" });
        }

        const isPasswordMatch = await bcrypt.compare(password, existingUser.password);
        if (isPasswordMatch) {
            req.session.userId = existingUser._id
            return res.redirect('/')
            
        }else{
        ;   return res.render('login', { message: "Incorrect password" });
        }
    }
    catch (err) {
        console.log("ERROR:", err);
        return res.render('login', { message: "A server error occurred during login" });
    }
};

const allusers =  (req, res) => {
    User.find()
    .then(response => {
        res.json(response);
    })
    .catch(err => {
        res.json({message: "Error fetching users"});
    })
}

const logout = (req, res) => {
    req.session.destroy((err) => {
        res.redirect('/login?message=Logged out successfully');
    })
}

module.exports = {
    signup
    , loginpage , register, login, allusers, logout
} 