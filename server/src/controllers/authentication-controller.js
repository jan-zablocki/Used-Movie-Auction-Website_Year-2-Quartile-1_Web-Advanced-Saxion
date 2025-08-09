import {userData} from "../database/user-data.js";
import {generateToken} from "../authentication/jwt-authentication.js";
import bcrypt from "bcrypt";

export const login = async (req, res) => {
    const username = req.body.username.toString();
    const password = req.body.password.toString();

    const user = userData.find(u => u.username === username);

    if(user === null || user === undefined || !(await bcrypt.compare(password, user.password))){
        return res.status(404).send({error:"Username or password is incorrect"});
    }

    return res.status(201).json({token: generateToken(user)});
};

export const register = async (req, res) => {
    const email = req.body.email;
    const username = req.body.username;
    const password = req.body.password;

    //Email, username or password is missing

    if(!isEmailValid(email)){
        return res.status(400).send({error:"Invalid email"});
    }

    if(!isUsernameValid(username)){
        return res.status(400).send({error:"Invalid username"});
    }

    if(!isPasswordValid(password)){
        return res.status(400).send({error:"Invalid password"});
    }

    if(isUsernameUsed(username)){
        return res.status(409).send({error:"Username is already used"});
    }

    if(isEmailUsed(email)){
        return res.status(409).send({error:"Email is already used"});
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = {
        id: (findHighestID()+1),
        username: username,
        email: email,
        password: hashedPassword,
        role: "bidder",
        auctions: []
    };

    userData.push(user);

    return res.status(201).send({success:"New user has been added!"});
};

//All the regex was taken from chatGPT
const isEmailValid = input => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(input === null || input === undefined){
        return false;
    }

    return regex.test(input);
};

const isUsernameValid = input => {
    const regex = /^[A-Za-z0-9.-]{3,64}$/;

    if(input === null || input === undefined){
        return false;
    }

    return regex.test(input);
};

const isPasswordValid = input => {
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,64}$/;

    if(input === null || input === undefined){
        return false;
    }

    return regex.test(input);
};

const findHighestID = () => userData.reduce((max, userData) => {
    return userData.id > max ? userData.id : max;
}, 0);

const isUsernameUsed = input => userData.some(user => user.username === input);

const isEmailUsed = input => userData.some(user => user.email === input);