"use client";

import { PDFDocument, rgb, StandardFonts } from "pdf-lib";
import QRCode from "qrcode";

export const DownloadPDF = async (student) => {
  try {
    // === 1️⃣ Load PDF Template ===
    const existingPdfBytes = await fetch("/templates/osh-certificates.pdf").then((res) =>
      res.arrayBuffer()
    );

    // === 2️⃣ Load PDF Document ===
    const pdfDoc = await PDFDocument.load(existingPdfBytes);
    const firstPage = pdfDoc.getPages()[0];
    const { width, height } = firstPage.getSize();

    console.log(`Certificate PDF dimensions: ${width} x ${height}`);

    // === 3️⃣ Embed Times fonts ===
    // const font = await pdfDoc.embedFont(StandardFonts.TimesRoman);
    // const fontBold = await pdfDoc.embedFont(StandardFonts.TimesRomanBold);
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);


    // === 4️⃣ Create QR Code for verification link ===
    const baseURL = "https://www.oshtrainings.uk/verification";
    const queryParams = `full_name=${encodeURIComponent(
      student.fullName
    )}&certificate_no=${encodeURIComponent(student.certificateNo)}`;
    const qrURL = `${baseURL}?${queryParams}`;

    const qrCodeDataURL = await QRCode.toDataURL(qrURL);
    const qrImage = await pdfDoc.embedPng(qrCodeDataURL);

    // === 5️⃣ Format date (19 Sep, 2025) ===
    const rawDate = new Date(student.date);
    const day = String(rawDate.getDate()).padStart(2, "0");
    const month = rawDate.toLocaleString("en-US", { month: "short" });
    const year = rawDate.getFullYear();
    const formattedDate = `${day} ${month}, ${year}`;

    // === 6️⃣ Text color and styling ===
    const textColor = rgb(0, 0, 0);

    // === 7️⃣ Full Name (centered)
    const nameFontSize = 22;
    const nameTextWidth = fontBold.widthOfTextAtSize(student.fullName, nameFontSize);
    const nameCenterX = (width - nameTextWidth) / 2;
    firstPage.drawText(student.fullName, {
      x: nameCenterX,
      y: 480,
      size: nameFontSize,
      font: fontBold,
      color: textColor,
    });

    // === 8️⃣ Course Name (auto-wrap if too long, single short line -> y=430) ===
const courseFontSize = 22;
const maxTextWidth = width * 0.8; // 80% of page width

// measure full course name width
const courseTextWidth = fontBold.widthOfTextAtSize(student.courseName, courseFontSize);

// split into lines respecting maxTextWidth (very similar to jsPDF splitTextToSize)
const words = student.courseName.split(" ");
let line = "";
const lines = [];

for (let i = 0; i < words.length; i++) {
  const testLine = line ? line + " " + words[i] : words[i];
  const testWidth = fontBold.widthOfTextAtSize(testLine, courseFontSize);
  if (testWidth > maxTextWidth && line !== "") {
    lines.push(line);
    line = words[i];
  } else {
    line = testLine;
  }
}
if (line) lines.push(line.trim());

// determine startY: if single line and fits within maxTextWidth -> use 430, otherwise use original 410
let startY = 410;
if (lines.length === 1 && courseTextWidth <= maxTextWidth) {
  startY = 400;
}

const lineHeight = courseFontSize + 5;
lines.forEach((txt, i) => {
  const textWidth = fontBold.widthOfTextAtSize(txt, courseFontSize);
  const x = (width - textWidth) / 2;
  const y = startY - i * lineHeight;
  firstPage.drawText(txt, {
    x,
    y,
    size: courseFontSize,
    font: fontBold,
    color: textColor,
  });
});

    // === 9️⃣ Institute Name (centered)
    const instituteName = student.institute || "Lead More SMC Pvt Ltd";
    const instFontSize = 22;
    const instTextWidth = font.widthOfTextAtSize(instituteName, instFontSize);
    const instCenterX = (width - instTextWidth) / 2;
    firstPage.drawText(instituteName, {
      x: instCenterX,
      y: 230,
      size: instFontSize,
      font: fontBold,
      color: textColor,
    });

    // === 🔟 Certificate No (bottom-left)
    firstPage.drawText(student.certificateNo, {
      x: 103,
      y: 35,
      size: 13,
      font:fontBold,
      color: textColor,
    });

    // === 11️⃣ Date (bottom-right)
    firstPage.drawText(formattedDate, {
      x: 488,
      y: 36,
      size: 12,
      font:fontBold,
      color: textColor,
    });

    // === 12️⃣ QR Code (bottom-right)
    const qrSize = 80;
    firstPage.drawImage(qrImage, {
      x: width - qrSize - 40,
      y: 45,
      width: qrSize,
      height: qrSize,
    });

    // === 13️⃣ Save & Download PDF ===
    const pdfBytes = await pdfDoc.save();
    const blob = new Blob([pdfBytes], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `${student.fullName}-certificate.pdf`;
    link.click();

    URL.revokeObjectURL(url);
  } catch (err) {
    console.error("Error generating PDF:", err);
  }
};
