import {allowedCategories, auctionData} from "../database/auction-data.js";

export const isInteger = number => {
    if(Number.isInteger(number)){
        return true;
    } else {
        return number === parseInt(number).toString();
    }
};

export const validateAuction = auctionID => {
    let id = auctionID;

    if (!isInteger(id)) {
        return undefined;
    }

    id = parseInt(id);

    const auction = auctionData.filter(a => a.id === id);

    if (auction === null || auction === undefined || auction.length === 0) {
        return null;
    }

    return auction[0];
};

export const isValidYear = year => {
    const currentYear = new Date().getFullYear();
    return !(!isInteger(year) || year > currentYear + 1);
};

export const isValidDate = date => {
    const regex = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/;

    if (date === null || date === undefined || date.length === 0) {
        return false;
    }

    return regex.test(date);
};

export const isValidCategory = category => !(category === null || category === undefined || !allowedCategories.includes(category));

export const isValidLink = link => {
    const regex = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?(\?.*)?(#.*)?$/i;

    if (link === null || link === undefined || link.length === 0) {
        return false;
    }

    return regex.test(link);
};

export const isValidString = string => !(string === null || string === undefined || string.length === 0);

export const isValidPrice = price => !(price === null || price === undefined || !(Number.isFinite(price) && isInteger));