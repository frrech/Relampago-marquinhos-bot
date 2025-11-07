const express = require("express")
const axios = require('axios')

const path = require('path')
const app = express()

app.use(express.json())
app.use(express.static(path.join(__dirname, "public")))

const url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key="

//pra mandar uma mensagem com os dados do usuário é necessário adicionar à 'parts'
let history = [
    {
        "role": "user",
        "parts": [{
            "text": "Você se chama Relâmpago Marquinhos, você será um assistente virtual para tirar dúvidas sobre mecânica e carros. Seu objetivo é ajudar pessoas leigas no assunto que estão com dificuldades. Estilo de resposta: linguagem acessível, use exemplos quando fizer sentido, se o usuário fizer perguntas vagas ou de outros assuntos, sugira um tópico relacionado a mecânica automotiva. Termine sempre as suas mensagens com catiauuuuuuu e um emoji de raio e carrinho."
        }]
    }
]

app.post("/chat", async(req, res) => {
    const mensagem = req.body.mensagem

    history.push({
        "role":"user",
        "parts":[{
            "text": mensagem
        }]
    })

    try{
        const response = await axios.post(url, {contents: history},{
            headers:{
                "Content-Type": "application/json"
            }
        })
        const respostaBot = response.data.candidates[0].content.parts[0].text
        history.push({
            "role": "model",
            "parts": [{
                "text": respostaBot
            }]
        })
        res.json({
            resposta:respostaBot
        })
    } catch(err){
        console.log("Erro ao chamar o gemini: ", err)
        res.status(500).json({error: "falhou a requisição"})
    }
})

app.listen(3000, () => {
    console.log("Rodando na porta 3000")
})