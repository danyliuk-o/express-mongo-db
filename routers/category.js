import {Router} from "express";
import {getCategories} from "../db/utils.js";

const router = Router();

router.get('/', async (req, res) => {
	try {
		const categories = await getCategories();
		if (!categories || categories.length === 0) {
			return res.render('category', { categories: [], message: 'No categories found.' });
		}
		res.render('category', { categories });
	} catch (error) {
		console.error('Fetch error:', error);
		res.status(500).render('category', { categories: [], message: 'Loading categories error' });
	}
});

router.get('/:categoryName/', async (req, res) => {
	const {categoryName} = req.params;
	res.render('category_single', {categoryName});
});

export default router;
