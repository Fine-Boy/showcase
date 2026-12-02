import express from "express"
import { getAdminAnalytics } from "../controller/analytics.controller.js"
import { authenticate } from "../middleware/authenticate.middleware.js"
import { authorize } from "../middleware/roles.middleware.js"

const router = express.Router()

router.get("/", authenticate, authorize("admin"), getAdminAnalytics)

export default router