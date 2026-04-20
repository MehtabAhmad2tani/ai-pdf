const express = require("express");
const { PDFDocument, StandardFonts } = require("pdf-lib");

const app = express();

app.get("/generate", async (req, res) => {
  try {
    const text = `
AIOU Assignment Questions

Q1: Define education?
Q2: What is learning?
Q3: Explain types of education.
Q4: What is the purpose of writing?
`;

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
    res.setHeader("Content-Disposition", "attachment; filename=assignment.pdf");
    res.send(Buffer.from(pdfBytes));

  } catch (err) {
    console.error(err);
    res.send("Error generating PDF");
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Running..."));
