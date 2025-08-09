import {getUsernameFromId} from "../utilities/data-retriever.js";
import {getUserIdFromToken} from "../authentication/jwt-authentication.js";

export const log = (req, res, next) => {
    const logDetails = {
        method: req.method,
        url: `${req.protocol}://${req.get('host')}${req.originalUrl}`, // Construct full URL
        timestamp: new Date().toISOString(),
        ip: req.headers['x-forwarded-for'] || req.ip
    };
    if(req.headers['authorization'] === undefined || req.headers['authorization'] === null){
        console.log(`[${logDetails.timestamp}] ${logDetails.method} request run at ${logDetails.url} from ${logDetails.ip}`);
        next();
    } else{
        const user = getUsernameFromId(getUserIdFromToken(req.headers['authorization']));
        console.log(`[${logDetails.timestamp}] ${logDetails.method} request run at ${logDetails.url} by ${user}`);
        next();
    }
};