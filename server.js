
import express from "express";

const app = express();
const PORT = 3000;

app.use(express.json());

let mensagens = [
    { id: 1, texto: "Primeira mensagem" },
    { id: 2, texto: "Segunda mensagem" },
    { id: 3, texto: "Terceira mensagem" }
];

// ROTAS DA SPRINT 01

app.get("/", (req, res) => {
    res.send("Servidor Mensageiro funcionando!");
});

app.get("/status", (req, res) => {
    res.json({
        status: "online"
    });
});

app.get("/sobre", (req, res) => {
    res.json({
        projeto: "Mensageiro",
        versao: "1.0"
    });
});

// ROTAS DA SPRINT 02

app.get("/mensagens", (req, res) => {
    res.json(mensagens);
});

app.get("/mensagens/:id", (req, res) => {
    const id = Number(req.params.id);

    const mensagem = mensagens.find((item) => item.id === id);

    if (!mensagem) {
        return res.status(404).json({
            erro: "Mensagem não encontrada"
        });
    }

    res.json(mensagem);
});

app.get("/total-mensagens", (req, res) => {
    res.json({
        total: mensagens.length
    });
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
