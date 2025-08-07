import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { dbConnection } from './database/dbConnection.js'
import {errorMiddleware} from './error/error.js'
import reservation from './routes/reservationRoute.js'
const app=express()

dotenv.config({path:'./config/config.env'})
app.use(cors({
  origin: [process.env.FRONTEND_URL],
  methods: ['GET', 'POST'],
  credentials: true
}));
// console.log(process.env.FRONTEND_URL)
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use('/api/reservation',reservation)
dbConnection()
app.use(errorMiddleware)
export default app