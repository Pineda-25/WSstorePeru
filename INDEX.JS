const express = require('express') //Frameword
const mysql = require('mysql2') //acceso db
const bodyparser = require('body-parser')

const app = express() 
app.use(bodyparser.json()) 

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'dbstoreperu'
})

db.connect((err) => {
    if (err) throw err;
    console.log("Conectado a la DB Store Peru...")
})

const PORT = 4000


app.post('/productos',(req, res) => {
    const {id_marca, descripcion, precio, stock, garantia} = req.body

    const sql = `
    INSERT INTO productos (id_marca, descripcion, precio, stock, garantia) 
    VALUES (?, ?, ?, ?, ?)`

    db.query(sql, [id_marca, descripcion, precio, stock, garantia], (err, results) => {
        if(err){
            return res.status(500).send({
                success: false,
                message: 'No se concreto la creacion'
            })
        }

        return res.send({
            success: true,
            message: 'Registro creado exitosamente'
        })
    })
})


app.get('/productos',(req, res) => {
    const sql = "SELECT * FROM productos LIMIT 10"
    db.query(sql, (err, results) => {
        if(err)return res.status(500).send({message : 'Error acceso a datos'})
        res.json(results)
    })
})



app.put('/productos/:id',(req, res) => {
    const {id} = req.params
    const {id_marca, descripcion, precio, stock, garantia} = req.body 


    const sql = `
    UPDATE productos SET id_marca = ? , 
    descripcion = ?, 
    precio = ?, 
    stock = ?, 
    garantia = ?
    WHERE id = ?` 

    db.query(sql, [id_marca, descripcion, precio, stock, garantia, id], (err, results) => {
        if(err){
            return res.status(500).send({
                success: false,
                message: 'Nose concreto la actualizacion'
            })
        }

        return res.send({
            success: true,
            message: 'Registro actualizado'
        })
    })
})

app.delete('/productos/:id',(req, res) => {
    const {id} = req.params

    const sql = `DELETE FROM productos WHERE id = ?`

    db.query(sql, [id], (err, results) => {
        if(err){
            return res.status(500).send({
                success: false,
                message: 'No se concreto la eliminacion'
            })
        }

        return res.send({
            success: true,
            message: 'Registro eliminado'
        })
    })
})

app.listen(PORT, () => {
    console.log("Servidor iniciado correctamente en http://localhost:4000")
})