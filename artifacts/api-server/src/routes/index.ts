import { Router, type IRouter } from "express";
import healthRouter from "./health";
import currenciesRouter from "./currencies";
import locationRouter from "./location";
import validationRouter from "./validation";

const router: IRouter = Router();

router.use(healthRouter);
router.use(currenciesRouter);
router.use(locationRouter);
router.use(validationRouter);

export default router;
