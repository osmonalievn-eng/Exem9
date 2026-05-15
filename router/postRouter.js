import { Router } from "express";
import Postcontroller from "../controller/Postcontroller.js";
import AuthMidlewere from "../middlewere/AuthMidlewere.js";
import postPermissionMiddleware from "../middlewere/postPermissionMiddleware.js";

const router = Router();

router.get("/", Postcontroller.getAll);
router.get("/:id", Postcontroller.getOne);

router.post("/", AuthMidlewere, Postcontroller.create);

router.put("/:id", AuthMidlewere, postPermissionMiddleware, Postcontroller.update);
router.delete("/:id", AuthMidlewere, postPermissionMiddleware, Postcontroller.remove);

export default router;
