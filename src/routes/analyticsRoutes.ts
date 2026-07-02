import express from "express";

import {getCitiesAnalytics, getCityAnalytics} from "../controllers/analyticsController";

const router = express.Router();
//routes for analystics cities and city
router.post("/analytics/cities", getCitiesAnalytics);
router.get("/analytics/city", getCityAnalytics);

export default router;