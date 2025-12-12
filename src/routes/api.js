import { Router } from 'express'
const router = Router()
import userController from '../controllers/UserController.js'


router.get('/users', userController.index)
router.post('/create/user', userController.store)
router.put('/update/user/:id', userController.update)

export default router