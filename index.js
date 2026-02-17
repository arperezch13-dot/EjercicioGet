// ## Objetivo
// Crear 02 bases de datos nuevas con ejercicios de conexión.

// ## Ejercicios

// ### 1era Base de Datos
// - Ejercicio de conexión con ping

// ### 2da Base de Datos
// - Conexión y GET en los paths que ustedes consideren

// ## Requisitos

// - Ser subido a un proyecto en GitHub
// - **No subir el .env**
// - Tiempo estimado: 30-40 minutos
// - Crear 02 repositorios (uno por cada ejercicio)
// - Trabajar en una rama separada de main llamada `feature`
// - Tener un archivo inicial en main (por ejemplo: txt)

import dotenv from 'dotenv';
import express from 'express';
import { MongoClient, ServerApiVersion } from 'mongodb';


dotenv.config();
const app = express();
const port = 5000;

const uri = process.env.MONGODB_URI;
const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
})

app.get('/Apps', async (req, res)=> {
    try {
      await client.connect();
      const db = client.db("Apps")
      const Apps = db.collection("DatingApps")
      const list = await Apps.find({}).toArray();
      res.json({success: true, data: list})  
    } catch (error) {
        res.status(500).json({success: false, message: error.message})
    }finally{
        await client.close();
    }
})

app.listen(port, () =>{
    console.log(`http://localhost:${port}`)
})
