import {getRole, isValidToken} from "../authentication/jwt-authentication.js";

export const isLoggedIn = (req, res, next) => {
    if(isValidToken(req.headers['authorization'])){
        next();
    } else {
        return res.status(401).send({error:"User needs to be logged in to perform this action"});
    }
};

export const isAdmin = (req, res, next) => {
    const userRole = getRole(req.headers['authorization']);
    if(userRole === "admin"){
        next();
    } else {
        return res.status(403).send({error:"Current user is not authorized to perform this action"});
    }
};