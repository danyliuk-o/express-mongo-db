import {getDb} from "./db.js";

const GOODS_LIMIT = 3

const getCategories = () => {
	const db = getDb(process.env.DB_NAME);
	const collection = db.collection('cats');
	return collection.find({}).toArray();
}

const getGoodsByAmount = amount => {
	const db = getDb(process.env.DB_NAME);
	return db.collection('goods').find().limit(amount).toArray();
}

const getPage = page => {
	const db = getDb(process.env.DB_NAME);
	return db.collection('pages').findOne({ url: page });
}


const notFoundHandler = async (req, res) => {
	try {
		const categories = await getCategories();
		const goods = await getGoodsByAmount(GOODS_LIMIT);

		res.status(404).render('404', {
			categories,
			goods,
			url: req.originalUrl
		});
	} catch (error) {
		console.error('Error fetching data for 404:', error);
		res.status(404).render('404', {
			categories: [],
			products: [],
			url: req.originalUrl,
			message: 'An error occurred while loading data.'
		});
	}
};

export {getCategories, getGoodsByAmount, getPage, notFoundHandler}
