const prisma = require("../config/database");
const bcrypt = require("bcrypt");

async function register(req, res) {
  try {
    const { nome, email, senha } = req.body;


    const userExists = await prisma.user.findUnique({
      where: { email },
    });

    if (userExists) {
      return res.status(400).json({ error: "Email já existe" });
    }

    const hash = await bcrypt.hash(senha, 10);

    const user = await prisma.user.create({
      data: {
        nome,
        email,
        senha: hash,
      },
    });

    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro no servidor" });
  }
}

module.exports = { register };