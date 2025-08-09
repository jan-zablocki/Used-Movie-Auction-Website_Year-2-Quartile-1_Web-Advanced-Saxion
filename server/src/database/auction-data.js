import {getAuctionEndDate} from "../utilities/data-retriever.js";

export const auctionData = [
    {
        id: 1,
        name: "Kingsman: The Secret Service",
        description: "Anti-social and unemployed, Eggsy Unwin faces several challenges when he gets recruited as a secret agent in a secret spy organisation in order to look for Richmond Valentine, an eco-terrorist.",
        endDate: getAuctionEndDate(7),
        category: "blu-ray",
        year: 2014,
        image: "https://m.media-amazon.com/images/M/MV5BODk1MTYwNTAtYmI5Zi00OWYyLWE0MzQtOWE4NDIxZmU2MjMwXkEyXkFqcGc@._V1_.jpg"
    },
    {
        id: 2,
        name: "Kiler",
        description: "Jerzy Kiler, a Warsaw taxi driver, is mistakenly taken for a hitman and placed in custody. He is then bailed out by a crime boss who offers him a new job.",
        endDate: getAuctionEndDate(3),
        category: "dvd",
        year: 1997,
        image: "https://m.media-amazon.com/images/M/MV5BNDM2OTcwM2YtZjc5Zi00OGMxLWFjMTMtOGFjZjBkNTMzMTkxXkEyXkFqcGc@._V1_FMjpg_UX701_.jpg"

    },
    {
        id: 3,
        name: "Day of the Wacko",
        description: "24 hours in the bitter life of a frustrated divorced teacher who stays in the vicious circle of his numerous obsessions.",
        endDate: getAuctionEndDate(5),
        category: "blu-ray",
        year: 2002,
        image: "https://m.media-amazon.com/images/M/MV5BNWRkNTEwZGEtODhmNi00MTA0LThhYzYtYWU3MDQzODY3ZWQ2XkEyXkFqcGc@._V1_FMjpg_UX960_.jpg"
    },
    {
        id: 4,
        name: "Matrix",
        description: "When a beautiful stranger leads computer hacker Neo to a forbidding underworld, he discovers the shocking truth--the life he knows is the elaborate deception of an evil cyber-intelligence.",
        endDate: getAuctionEndDate(1),
        category: "vhs",
        year: 1999,
        image: "https://m.media-amazon.com/images/M/MV5BN2NmN2VhMTQtMDNiOS00NDlhLTliMjgtODE2ZTY0ODQyNDRhXkEyXkFqcGc@._V1_FMjpg_UY3156_.jpg"

    },
    {
        id: 5,
        name: "Miś",
        description: "The paradoxical and comedic life of the president of the “Tęcza” sports club during the PRL era (Polish People’s Republic).",
        endDate: getAuctionEndDate(9),
        category: "blu-ray",
        year: 1980,
        image: "https://m.media-amazon.com/images/M/MV5BY2I4ZTU1MmYtOTE1OS00OTIwLTg5ZTAtMzA0NjU4OTkzYjZkXkEyXkFqcGc@._V1_FMjpg_UX421_.jpg"
    },
    {
        id: 6,
        name: "Sexmission",
        description: "Two scientists are placed into a 3-year hibernation, but when they wake up, it turns out to have been 50 years, and they are the only two males in a new underground society composed exclusively of women.",
        endDate: getAuctionEndDate(11),
        category: "blu-ray",
        year: 1983,
        image: "https://fwcdn.pl/fpo/11/63/1163/8113551_1.3.jpg"
    }
];

export const allowedCategories = ["blu-ray", "dvd", "vhs"];
export const allowedSorting = ["year", "name"];

