let slideData = [];

function generate() {
  const topic = document.getElementById("topic").value;
  const slides = document.getElementById("slides").value;

  fetch("http://localhost:5000/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ topic, slides })
  })
    .then(res => res.json())
    .then(data => {
      slideData = data;
      let html = "";
      data.forEach((slide, index) => {
        html += `<h3>Slide ${index + 1}: ${slide.title}</h3>
                 <p>${slide.content}</p>`;
      });
      document.getElementById("output").innerHTML = html;
    });
}

function downloadPPT() {
  let text = "";
  slideData.forEach((slide, i) => {
    text += `Slide ${i + 1}: ${slide.title}\n${slide.content}\n\n`;
  });

  const blob = new Blob([text], { type: "text/plain" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "presentation.pdf";
  link.click();
}