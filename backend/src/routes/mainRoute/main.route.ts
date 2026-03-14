import {Router} from 'express'
import authRouter from '../auth.route.js'
import interviewRouter from '../interview.route.js'

const mainRouter = Router()
mainRouter.use('/auth',authRouter)
mainRouter.use('/interview',interviewRouter)

export default mainRouter
