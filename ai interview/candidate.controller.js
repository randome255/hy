import fs from "fs";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf.mjs";

export const candidateCV = async (req, res) => {
  try {
    const file = req.files?.resume?.[0]; 
    if (!file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    // Read PDF as buffer
    const data = new Uint8Array(fs.readFileSync(file.path));

    // Load PDF
    const pdf = await pdfjsLib.getDocument({ data }).promise;

    let fullText = "";
    const maxPages = Math.min(pdf.numPages, 50);

    for (let pageNum = 1; pageNum <= maxPages; pageNum++) {
      const page = await pdf.getPage(pageNum);
      const content = await page.getTextContent();
      const strings = content.items.map((item) => item.str);
      fullText += strings.join(" ") + "\n\n";
    }

    return res.status(200).json({ text: fullText });
  } catch (err) {
    console.error("PDF parse error:", err);
    res.status(500).json({ message: "Error extracting PDF", error: err.message });
  }
};
