import { Router, type IRouter } from "express";
import healthRouter from "./health";
import currenciesRouter from "./currencies";
import locationRouter from "./location";
import validationRouter from "./validation";
import kycRouter from "./kyc";
import aiPricingRouter from "./ai-pricing";

const router: IRouter = Router();

router.use(healthRouter);
router.use(currenciesRouter);
router.use(locationRouter);
router.use(validationRouter);
router.use(kycRouter);
router.use(aiPricingRouter);

export default router;
