const mongoose = require("mongoose");
const Deal = require("./models/Deal");
require("dotenv").config();

mongoose.connect(process.env.MONGO_URI).then(async () => {
  await Deal.deleteMany();

  await Deal.insertMany([
    {
      title: "AWS Activate Credits",
      description: "Get cloud credits for early-stage startups.",
      category: "Cloud",
      partnerName: "Amazon Web Services",
      eligibility: "Registered startup",
      isLocked: true,
    },
    {
      title: "Notion Pro",
      description: "Free Notion Pro for teams.",
      category: "Productivity",
      partnerName: "Notion",
      eligibility: "Any startup team",
      isLocked: false,
    },
  ]);

  console.log("Deals seeded");
  process.exit();
});
