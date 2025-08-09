import jwt from "jsonwebtoken";
const JWT_SECRET = "IKnowThisIsSupposedToBeSuperDuperSecretAndNotOnGitButHereWeAre"; //For examination purposes, this string is located here

export const getUserIdFromToken = token => {
    if(token === null || token === undefined){
        return -1;
    } else {
        const parsedToken = token.split(' ')[1];
        const data = jwt.decode(parsedToken);
        return data.id;
    }

};

export const getRole = token => {
    const parsedToken = token.split(' ')[1];
    const data = jwt.decode(parsedToken);
    return data.role;
};

export const isValidToken = token => {
    try {
        const parsedToken = token.split(' ')[1];
        jwt.verify(parsedToken, JWT_SECRET);
        return true;
    } catch (err) {
        //TO-DO: RE-ENABLE AUTHENTICATION
        return false;
        // return true;
    }
};

export const generateToken = user => jwt.sign({id: user.id, role: user.role}, JWT_SECRET, {expiresIn: '24h'});