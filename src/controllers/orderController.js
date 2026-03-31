const prisma = require("../config/database");

async function createOrder(req, res) {
  const items = await prisma.cartItem.findMany({
    where: { userId: req.user.id },
    include: { product: true },
  });

  let total = 0;

  items.forEach(item => {
    total += item.quantidade * item.product.preco;
  });

  const order = await prisma.order.create({
    data: {
      userId: req.user.id,
      total,
    },
  });

  res.json(order);
}

module.exports = { createOrder };