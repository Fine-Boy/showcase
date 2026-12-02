import express from "express"
import { getAllUser } from "../controller/user.controller.js"
import { authenticate } from "../middleware/authenticate.middleware.js"
import { authorize } from "../middleware/roles.middleware.js"

const router = express.Router()

router.get("/", authenticate, authorize("admin"), getAllUser)

export default router