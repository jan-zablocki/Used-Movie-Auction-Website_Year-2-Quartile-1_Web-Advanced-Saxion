export const userData = [
    {
        id: 1,
        username: "user",
        email: "user@saxion.nl",
        password: "$2b$12$XugLfLgayXhwoB3O79w2T.5fluaU0wo./xxGFGib5uxiIFqkZSWRW",
        role: "bidder",
        auctions: []
    },
    {
        id: 2,
        username: "admin",
        email: "admin@saxion.nl",
        password: "$2b$12$13SSlKItMcnFfCp/H4Gxhe8eUNVL0deca07EZYlzh5pHhA/eENGtu",
        role: "admin",
        auctions: [1,2,3,4,5,6]
    }
];

export const allowedRoles = ["bidder", "admin"];