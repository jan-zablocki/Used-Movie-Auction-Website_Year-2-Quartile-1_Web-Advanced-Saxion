// export async function postRole(req,res){
//
// }
//
// export async function deleteRole(req,res){
//
// }

import {getUserIdFromToken} from "../authentication/jwt-authentication.js";
import {getIdFromUsername, getUserData} from "../utilities/data-retriever.js";
import {isInteger} from "../utilities/data-validation.js";
import {allowedRoles} from "../database/user-data.js";

export const putRole = (req, res) => {
    const userID = getIdFromUsername(req.params.username);
    const role = req.body.role;

    if(role === null || role === undefined){
        return res.status(400).send({error:"Parameter 'role' in the JSON has not been defined properly"});
    }

    if(!isInteger(userID)){
        return res.status(400).send({error:"Invalid user ID"});
    }

    if(parseInt(userID) === getUserIdFromToken(req.headers['authorization'])){
        return res.status(409).send({error:"Cannot edit roles for self"});
    }

    const user = getUserData(userID);

    if(user === null || user === undefined){
        return res.status(404).send({error:"User not found"});
    }

    if(!allowedRoles.includes(role)){
        return res.status(400).send({error: "Invalid roles. This are the only allowed roles: " + allowedRoles});
    }

    user.role = role;

    return res.status(200).json({
        id: user.id,
        username: user.username,
        role: user.role
    });
};