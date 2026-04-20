const express = require("express");
const { PDFDocument, StandardFonts } = require("pdf-lib");

const app = express();

app.get("/generate", async (req, res) => {

  // 🔹 Dummy سوال (ابھی test کے لیے)
  const text = `
  AIOU Assignment Questions

  Q1: Define education?
  Q2: What is learning?
  Q3: Explain types of education.
  Q4: لکھنے کا مقصد کیا ہے؟
  `;

  // 🔹 PDF بنائیں
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage();

  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

  page.drawText(text, {
    x: 50,
    y: 700,
    size: 12,
    font
  });

  const pdfBytes = await pdfDoc.save();

  res.setHeader("Content-Type", "application/pdf");
  res.send(Buffer.from(pdfBytes));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Running..."));
