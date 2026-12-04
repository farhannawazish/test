import cors from 'cors'
import express from 'express'
import dotenv from 'dotenv'
import mongoose from 'mongoose'

dotenv.config()
const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())

app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the deployment demo API.' })
})

const connectToDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('Connected to the database.')
  } catch (error) {
    console.error('Error connecting to the database:', error)
  }
}
app.post('/api/data', async (req, res) => {
  const {name , email, age} = req.body
  try {
    const newData = new DataModel({ name, email, age })
    await newData.save()
    res.status(201).json({ message: 'Data saved successfully.' })
  } catch (error) {
    console.error('Error saving data:', error)
    res.status(500).json({ message: 'Error saving data.' })
  }
})

app.get('/api/data', async (req, res) => {
  try {
    const data = await DataModel.find()
    res.json(data)
  } catch (error) {
    console.error('Error retrieving data:', error)
    res.status(500).json({ message: 'Error retrieving data.' })
  }
})
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'The server is running.' })
})

app.listen(PORT, () => {
  connectToDatabase()
  console.log(`Server is running on port ${PORT}`)
})
