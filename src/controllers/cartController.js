const prisma = require("../config/database");

async function addToCart(req, res) {
  const { productId, quantidade } = req.body;

  const item = await prisma.cartItem.create({
    data: {
      userId: req.user.id,
      productId,
      quantidade,
    },
  });

  res.json(item);
}

async function getCart(req, res) {
  const items = await prisma.cartItem.findMany({
    where: { userId: req.user.id },
    include: { product: true },
  });

  res.json(items);
}

module.exports = { addToCart, getCart };