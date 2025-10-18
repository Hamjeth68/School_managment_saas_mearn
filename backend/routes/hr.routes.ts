import { Router } from "express"
import { HRController } from "../controllers/hr.controller"
import { DepartmentController } from "../controllers/department.controller"
import { PositionController } from "../controllers/position.controller"

const router = Router()

// Overview
router.get("/overview", HRController.overview)

// Employees
router.get("/employees", HRController.listEmployees)
router.post("/employees", HRController.createEmployee)
router.put("/employees/:id", HRController.updateEmployee)
router.delete("/employees/:id", HRController.deleteEmployee)

// Leaves
router.get("/leaves", HRController.listLeaves)
router.post("/leaves", HRController.createLeave)
router.patch("/leaves/:id/status", HRController.updateLeaveStatus)

// Departments
router.get("/departments", DepartmentController.list)
router.post("/departments", DepartmentController.create)
router.put("/departments/:id", DepartmentController.update)
router.delete("/departments/:id", DepartmentController.remove)

// Positions
router.get("/positions", PositionController.list)
router.post("/positions", PositionController.create)
router.put("/positions/:id", PositionController.update)
router.delete("/positions/:id", PositionController.remove)

export default router
