import express from 'express';
import cors from 'cors';

import auctionsRouter from "./routes/auctions-router.js";
import authenticationRouter from "./routes/authentication-router.js";
import bidRouter from "./routes/bid-router.js";
import roleRouter from "./routes/role-router.js";
import {isLoggedIn} from "./middleware/login-validation-middleware.js";

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({
  extended: true
}));


app.use('/api/v1/auctions', isLoggedIn, auctionsRouter);
app.use('/api/v1/authentication', authenticationRouter);
app.use('/api/v1/bids', isLoggedIn, bidRouter);
app.use('/api/v1/roles', isLoggedIn, roleRouter);

app.use((req, res) => {
  res.status(404).json({error: 'Page not found' });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});