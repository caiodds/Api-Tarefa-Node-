const express = require('express')
const app = express()
const port = 3000;

app.use(express.json())
let tarefas = []

app.get("/" , (req,res) =>{
    res.send({tarefas})
})

app.post("/tarefa",(req,res)=>{
    const novaTarefa ={
        id: Date.now(),
        titulo:titulo = req.body
    }

    tarefas.push(novaTarefa)
    res.status(201).send({message:"Tarefa criada",tarefas:novaTarefa})

})

app.delete('/tarefas/:id',(req,res)=>{
    const id = parseInt(req.params.id);
    const inicial = tarefas.length;

    tarefas = tarefas.filter(t => t.id !== id);

    if(tarefas.length < inicial){
        res.status(200).json({message:`Tarefa do id ${id} removido`})
    }else{
        res.status(404).json({message: `Tarefa Não encontrada`})
    }
})

app.listen(port,()=>{
    console.log("rodando")
})