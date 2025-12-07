import {Router} from "express";
import {getPage} from "../db/utils.js";

const router = Router();

router.get('/', async (req, res) => {
	try {
		const aboutData = await getPage('about');
		res.render('about', { about: aboutData });
	} catch (err) {
		res.status(500).send('Помилка при отриманні даних для сторінки About');
	}
})

export default router;
