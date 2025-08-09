import {userData} from "../database/user-data.js";
import {auctionData} from "../database/auction-data.js";

export const getCurrentDate = () => {
    const currentDate = new Date();
    currentDate.setDate(currentDate.getDate());
    return currentDate;
};

export const getUserData = id => userData.find(u => u.id === parseInt(id));

export const getUsernameFromId = id => {
    const user = userData.find(user => user.id === parseInt(id));
    if(user){
        return user.username;
    }
};

export const getIdFromUsername = username => {
    const user = userData.find(user => user.username === username);
    if(user){

        return user.id;
    } else {
        return -1;
    }

};

export const getAuctionEndDate = daysRemaining => {
    const currentDate = new Date();
    currentDate.setDate(currentDate.getDate() + daysRemaining);
    return currentDate;
};

