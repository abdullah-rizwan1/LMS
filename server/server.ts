import { app } from './app'
require('dotenv').config()
import connectDB from './utils/db'

const PORT = process.env.PORT || 8001

app.listen(PORT, () => {
    console.log(`Server is listening on PORT: 8000`)
    connectDB()
})
