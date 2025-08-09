import {allowedCategories, allowedSorting, auctionData} from "../database/auction-data.js";
import {
    isValidCategory,
    isValidDate,
    isValidLink,
    isValidPrice,
    isValidString,
    isValidYear,
    validateAuction
} from "../utilities/data-validation.js";
import {bidData} from "../database/bid-data.js";
import {getAuctionEndDate, getCurrentDate} from "../utilities/data-retriever.js";
import {getUserIdFromToken} from "../authentication/jwt-authentication.js";

export const getAllAuctions = (req, res) => {
    //const { name, lowerPrice, highestPrice, category, sort, order } = req.query;
    const { name, category, sort, order } = req.query;

    let sortedAuctions = auctionData;

    if (name) {
        sortedAuctions = sortedAuctions.filter(auction =>
            auction.name.toLowerCase().includes(name.toLowerCase())
        );
    }

    // if (lowerPrice) {
    //     bidData.
    //     sortedAuctions = sortedAuctions.filter(auction => auction.price >= parseInt(lowerPrice));
    // }
    //
    // if (highestPrice) {
    //     sortedAuctions = sortedAuctions.filter(auction => auction.price <= parseInt(highestPrice));
    // }

    if (category) {
        sortedAuctions = sortedAuctions.filter(auction =>
            auction.category.toLowerCase() === category.toLowerCase()
        );
    }

    if (sort) {
        if (allowedSorting.includes(sort)) {
            sortedAuctions = sortMovies(sortedAuctions, sort, order);
        }
    }

    const trimmedAuctions = sortedAuctions.map(auction => ({
        id: auction.id,
        name: auction.name,
        year: auction.year,
        image: auction.image,
        category: auction.category
    }));

    return res.status(200).json(trimmedAuctions);
};

export const getAuction =  (req, res) => {
    const auction = validateAuction(req.params.auctionID);

    if(auction === undefined){
        return res.status(400).send({error:"Invalid auction ID"});
    }

    if(auction === null){
        return res.status(404).send({error:"Auction not found"});
    }

    const fullHost = `${req.protocol}://${req.get('host')}`;

    auction.bids = `${fullHost}/api/v1/bids/auction/${auction.id}`;

    return res.status(200).json(auction);
};

export const postAuction = (req, res) => {
    const { name, description, category, image, startingPrice } = req.body;
    let { endDate, year }= req.body;

    if(!isValidString(name)){
        return res.status(400).send({error:"Invalid name has been provided"});
    }

    if(!isValidString(description)){
        return res.status(400).send({error:"Invalid description data has been provided"});
    }

    if(!isValidDate(endDate)){
        endDate = getAuctionEndDate(14); //By default, if end date of an auction is 14 if not provided or invalid. The admin can later edit it if they don't like it.
        //res.status(400).send({error:"Invalid auction end date data has been provided"})
    }

    if(!isValidYear(year)){
        return res.status(400).send({error:"Invalid year has been provided"});
    }

    if(!isValidCategory(category)){
        return res.status(400).send({error:"Invalid category data has been provided"});
    }

    if(!isValidLink(image)){
        return res.status(400).send({error:"Invalid image link data has been provided"});
    }

    if(!isValidPrice(startingPrice)){
        return res.status(400).send({error:"Invalid starting price of the auction"});
    }

    const newAuctionID = getHighestAuctionID() + 1;
    year = parseInt(year);

    const auction = {
        id: newAuctionID,
        name: name.toString(),
        description: description.toString(),
        endDate: endDate,
        category: category.toString(),
        year: year,
        image: image.toString()
    };

    const startingBid = {
        id: newAuctionID,
        bids: [
            {
                user: getUserIdFromToken(req.headers['authorization']),
                amount: startingPrice,
                date: getCurrentDate()
            }
        ]
    };

    auctionData.push(auction);
    bidData.push(startingBid);

    return res.status(201).json(auction);
};

export const putAuction = (req, res) => {
    const auction = validateAuction(req.params.auctionID);

    if(auction === undefined){
        return res.status(400).send({error:"Invalid auction ID"});
    }

    if(auction === null){
        return res.status(404).send({error:"Auction not found"});
    }

    const body = req.body;

    if(isValidString(body.name)){
        auction.name = body.name;
    }

    if(isValidString(body.description)){
        auction.description = body.description;
    }

    if(isValidDate(body.endDate)){
        auction.endDate = body.endDate;
    }

    if(isValidCategory(body.category)){
        auction.category = body.category;
    }

    if(isValidYear(body.year)){
        auction.year = body.year;
    }

    if(isValidLink(body.image)){
        auction.image = body.image;
    }

    return res.status(200).json(auction);

};

export const deleteAuction = (req, res) => {
    const auction = validateAuction(req.params.auctionID);

    if(auction === undefined){
        return res.status(400).send({error:"Invalid auction ID"});
    }

    if(auction === null){
        return res.status(404).send({error:"Auction not found"});
    }

    const index = auctionData.findIndex(a => a.id === auction.id);

    auctionData.splice(index,1);

    return res.status(200).json(auction);

};

function sortMovies(array, sortBy, order = 'asc') {
    return array.sort((a, b) => {
        // Sorting by the 'name' field
        if (sortBy === 'name') {
            const nameA = a.name.toLowerCase();
            const nameB = b.name.toLowerCase();

            if (nameA < nameB) return order === 'asc' ? -1 : 1;
            if (nameA > nameB) return order === 'asc' ? 1 : -1;
            return 0;
        }

        // Sorting by the 'year' field
        if (sortBy === 'year') {
            return order === 'asc' ? a.year - b.year : b.year - a.year;
        }

        // Return the array as is if sortBy is not valid
        return array;
    });
}

const getHighestAuctionID = () => auctionData.reduce((maxId, auction) => auction.id > maxId ? auction.id : maxId, -1);