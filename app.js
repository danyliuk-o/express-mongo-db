import dotenv from 'dotenv';
dotenv.config()

console.log('DB_NAME in app.js:', process.env.DB_NAME);
import express from 'express';
import {MongoClient} from "mongodb";
import homeRouter from "./routers/home.js";
import categoryRouter from "./routers/category.js";
import aboutRouter from "./routers/about.js";
import {setClient} from "./db/db.js";
import {notFoundHandler} from "./db/utils.js";

const app = express();

const PORT = process.env.PORT || 5300;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017';

app.set('view engine', 'pug');
app.set('views', './views');
app.use(express.static('public'));

const client = new MongoClient(MONGO_URI);
await client.connect();
setClient(client);
console.log(`connect to MongoDB - OK`);

app.use('/', homeRouter)
app.use('/category', categoryRouter)
app.use('/about', aboutRouter)
app.use(notFoundHandler);

app.listen(PORT, () => console.log(`http://localhost:${process.env.PORT}`));
