import {bidData} from "../database/bid-data.js";
import {isInteger} from "../utilities/data-validation.js";
import {getCurrentDate, getUserData, getUsernameFromId} from "../utilities/data-retriever.js";
import {getUserIdFromToken} from "../authentication/jwt-authentication.js";
import {auctionData} from "../database/auction-data.js";

//Methods used by calls directly
export const getUserBids = (req, res) => {
    const userID = getUserIdFromToken(req.headers['authorization']); //TO-DO: Once tokens are implements, read the user ID from the token

    const user = getUserData(userID);
    const userAuctions = [];

    for (const auctionID of user.auctions){
        const auction = auctionData.find(auction => auction.id === auctionID)
        if(auction){
            const bid = getBiggestUsersBid(userID, auction.id);
            const processedBid = {
                auctionID: auction.id,
                auctionName: auction.name,
                amount: bid.amount,
                date: bid.date
            };
            userAuctions.push(processedBid);
        }
    }

    return res.status(200).json(userAuctions);
};

export const getAuctionBids = (req, res) => {
    let auctionID = req.params.auctionID;

    if(!isInteger(auctionID)){
        return res.status(400).send({error:'Invalid Auction ID'});
    }

    auctionID = parseInt(auctionID);

    const bids = getBids(auctionID);

    if(bids === null){
        return res.status(404).send({error:'Auction ID not found'});
    }

    const updatedBids = bids.map(bid => ({
        ...bid,
        user: getUsernameFromId(bid.user)
    }));

    return res.status(200).json(updatedBids);
};

export const postBid = (req, res) => {
    let newBidSize = req.body.amount;
    let auctionID = req.params.auctionID;
    const userID = getUserIdFromToken(req.headers['authorization']);

    if(!isInteger(auctionID)){
        return res.status(400).send({error:'Invalid Auction ID'});
    }

    if(newBidSize === null || newBidSize === undefined){
        return res.status(400).send({error:"JSON is missing 'amount' value defining the bid size"});
    }

    if(!Number.isFinite(newBidSize) && isInteger){
        return res.status(400).send({error:'Invalid bid number'});
    }

    auctionID = parseInt(auctionID);
    newBidSize = parseFloat(newBidSize);

    const bids = getBids(auctionID);

    if(bids === null || bids === undefined){
        return res.status(404).send({error:"Auction ID not found"});
    }

    if(newBidSize <= (getBiggestBid(auctionID))){
        return res.status(400).send({error:"Provided bid is equal or lower then the highest bid"});
    }

    //0.25 is added to make sure that the bids are not increase by 0.01 cent at a time, but at least 0.25 cents
    if(newBidSize < (getBiggestBid(auctionID) + 0.25)){
        return res.status(400).send({error:"Provided bid needs to be bigger by more then 0.25 cents"});
    }

    const newBid = {
        user: userID,
        amount: newBidSize,
        date: getCurrentDate()
    };

    bids.push(newBid);

    addAuctionToUser(userID, auctionID);

    return res.status(201).send(newBid);
};

//Methods used by this javascript file

const getBids = id => {
    const data = bidData.find(data => data.id === parseInt(id));
    if(data === null || data === undefined){
        return null;
    } else {
        return data.bids;
    }
};

const getBiggestBid = id => {
    const bids = getBids(id);
    return bids.reduce((max, bid) => {
        return bid.amount > max ? bid.amount : max;
    }, -1);
};

const getBiggestUsersBid = (userID, auctionID) => {
    const bids = getBids(auctionID);
    bids.filter(bid => bid.user === userID);
    return bids.reduce((max, bid) => {
        return bid;
    }, 0);
};

const addAuctionToUser = (userID, auctionID) => {
    const user = getUserData(userID);
    if(user !== null && user !== undefined){
        if(!user.auctions.includes(auctionID)){
            user.auctions.push(auctionID);
        }
    }
};
