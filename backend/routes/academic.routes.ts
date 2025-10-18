import { Router } from "express"
import { AcademicController } from "../controllers/academic.controller"

const router = Router()

// Grades
router.get("/grades", AcademicController.getGrades)
router.post("/grades", AcademicController.createGrade)
router.patch("/grades/:id", AcademicController.updateGrade)
router.delete("/grades/:id", AcademicController.deleteGrade)
router.put("/grades/bulk", AcademicController.bulkUpdateGrades)

// Curriculum
router.get("/curriculum", AcademicController.getCurriculumUnits)
router.post("/curriculum", AcademicController.createCurriculumUnit)
router.patch("/curriculum/:id", AcademicController.updateCurriculumUnit)
router.delete("/curriculum/:id", AcademicController.deleteCurriculumUnit)

// Calendar
router.get("/calendar/events", AcademicController.getCalendarEvents)
router.post("/calendar/events", AcademicController.createCalendarEvent)
router.patch("/calendar/events/:id", AcademicController.updateCalendarEvent)
router.delete("/calendar/events/:id", AcademicController.deleteCalendarEvent)

// Subjects
router.get("/subjects", AcademicController.getSubjects)
router.post("/subjects", AcademicController.createSubject)
router.patch("/subjects/:id", AcademicController.updateSubject)

// Classes
router.get("/classes", AcademicController.getClasses)
router.post("/classes", AcademicController.createClass)
router.patch("/classes/:id", AcademicController.updateClass)

// Analytics
router.get("/analytics/grades", AcademicController.getGradeAnalytics)
router.get("/analytics/curriculum", AcademicController.getCurriculumProgress)

export default router
