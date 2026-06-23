import express from "express";
import voteRoutes from "./vote.routes.js";
import adminRoutes from "./admin.routes.js";
import employeeRoutes from "./employee.route.js";

const router = express.Router();

router.use("/votes", voteRoutes);

router.use("/admin", adminRoutes);

router.use("/employee", employeeRoutes);

export default router;
