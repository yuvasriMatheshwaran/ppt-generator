const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());

function generateSlides(topic, count) {
  const slides = [
    {
      title: `Introduction to ${topic}`,
      content: `${topic} is an important topic that explains the basic ideas and overview of the subject.`
    },
    {
      title: `Key Concepts of ${topic}`,
      content: `The key concepts of ${topic} include fundamental principles, structure, and working methods.`
    },
    {
      title: `Applications of ${topic}`,
      content: `${topic} is widely used in real-world applications, education, and industry.`
    },
    {
      title: `Advantages of ${topic}`,
      content: `${topic} provides many advantages such as efficiency, flexibility, and improved performance.`
    },
    {
      title: `Conclusion`,
      content: `In conclusion, ${topic} plays a significant role and has great importance in modern times.`
    }
  ];

  return slides.slice(0, count);
}

app.post("/generate", (req, res) => {
  const { topic, slides } = req.body;

  if (!topic || !slides) {
    return res.status(400).json({ error: "Topic and slides required" });
  }

  const result = generateSlides(topic, slides);
  res.json(result);
});

app.listen(5000, () => {
  console.log("Backend running at http://localhost:5000");
});
