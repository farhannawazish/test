import cors from 'cors'
import express from 'express'

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())

app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the deployment demo API.' })
})

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'The server is running.' })
})

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})
