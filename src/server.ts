import express, { Request, Response } from 'express'
import {Pool} from "pg";
import dotenv from 'dotenv';
import path from 'path';
const app = express()
const port = 5000;

dotenv.config({path: path.join(process.cwd(), '.env')});

const pool = new Pool({
    connectionString:`${process.env.CONNECTION_STR}`,
     
});

const initDB=async()=>{
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users(
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    age INT,
    phone VARCHAR(20),
    address VARCHAR(255),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
    )`);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS todos(
      id SERIAL PRIMARY KEY,
      user_id INT REFERENCES users(id) ON DELETE CASCADE,
      title VARCHAR(255) NOT NULL,
      description TEXT,
      is_completed BOOLEAN DEFAULT FALSE,
      due_date DATE,
      created_at TIMESTAMP DEFAULT NOW(),
      updated_at TIMESTAMP DEFAULT NOW()
      )`);

}

initDB();
    
// parser
app.use(express.json())
// app.use(express.urlencoded({ extended: true }));

app.get('/', (req: Request, res:Response) => {
  res.send('Hello World!')
})
app.post("/", (req: Request, res:Response) => {
    console.log(req);

    res.status(200).json({ 
        success: true,      
         message: "API is working"
    })
    
});
app.listen(port, () => {
  console.log(`app running on port ${port}`)
})
