import { Router } from "express";
import resourcesRouter from "./routes/resources.js";
import resources_skillsRouter from "./routes/resources_skills.js";
import skillsRouter from "./routes/skills.js";
import themesRouter from "./routes/themes.js";

const router = Router();

router.use("/resources", resourcesRouter);
router.use("/resources_skills", resources_skillsRouter);
router.use("/skills", skillsRouter);
router.use("/themes", themesRouter);

export default router;
