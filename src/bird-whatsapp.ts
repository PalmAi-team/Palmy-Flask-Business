import { BirdClient } from "@messagebird/sdk";
const apiKey = process.env.BIRD_API_KEY;
if (!apiKey) throw new Error("Set BIRD_API_KEY");
const bird = new BirdClient({ apiKey });
const msg = await bird.whatsapp.send({
  to: "+13412043164",
  template: { slug: "bird_delivery_update", parameters: { ref: "A1B2C3D4", date: "10 Jul 2026" } },
});
console.log(msg.id, msg.status);
