import 'dotenv/config'
import express from "express"
import { serve } from "inngest/express"
import { inngest } from "./inngest/client.js"
import { functions } from "./inngest/functions/index.js"

const app = express()

app.use(express.json())

app.use("/api/inngest", serve({client: inngest, functions}))//route where export all the logs og inngest

app.listen(3000, () =>{
    console.log("server running on http://localhost:3000")
})