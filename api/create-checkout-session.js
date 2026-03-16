import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export default async function handler(req, res) {

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { plan } = req.body;

  const prices = {
    basic: "price_1TBiTmJx2x2hWXfsARoXWkuu",
    pro: "price_1TBiVdJx2x2hWXfs5VVhxGJ2",
    premium: "price_1TBiWNJx2x2hWXfs1eigtaht"
  };

  const priceId = prices[plan];

  if (!priceId) {
    return res.status(400).json({ error: "Invalid plan" });
  }

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    payment_method_types: ["card"],
    line_items: [
      {
        price: priceId,
        quantity: 1
      }
    ],
    success_url: "https://free-jay-barber-c0zldt94s-englszzs-projects.vercel.app/success.html",
    cancel_url: "https://free-jay-barber-c0zldt94s-englszzs-projects.vercel.app/"
  });

  res.json({ url: session.url });

}