const express = require('express')
const app = express()
const port = process.env.PORT || 3000

require('./db/mongoose')

app.use(express.json())

const userRouter = require('./routers/user')
const expenseRouter = require('./routers/expense')

app.use(userRouter)
app.use(expenseRouter)

app.listen(port, () => { console.log('All Done Successfully') })
