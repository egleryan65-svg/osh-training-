import { PDFDocument, rgb, StandardFonts } from "pdf-lib";
import QRCode from "qrcode";

export const DownloadCard = async (student) => {
    try {
        // === 1. Fetch PDF Template from public folder ===
        const existingPdfBytes = await fetch("/templates/OSH_CARD_FOR_PDF.pdf").then((res) =>
            res.arrayBuffer()
        );

        // === 2. Load PDF Document ===
        const pdfDoc = await PDFDocument.load(existingPdfBytes);

        const pages = pdfDoc.getPages();
        const firstPage = pages[0];

        const { height, width } = firstPage.getSize();
        console.log(`PDF dimensions: ${width} x ${height}`);


        // === 3. Embed fonts ===
        const font = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
        const fontNormal = await pdfDoc.embedFont(StandardFonts.Helvetica);

        // === 4. Create QR Code (same logic as in DownloadPDF) ===
        const baseURL = "https://www.oshtrainings.uk/verification";
        const queryParams = `full_name=${encodeURIComponent(
            student.fullName
        )}&certificate_no=${encodeURIComponent(student.certificateNo)}`;
        const qrURL = `${baseURL}?${queryParams}`;

        const qrCodeDataURL = await QRCode.toDataURL(qrURL);
        const qrImage = await pdfDoc.embedPng(qrCodeDataURL);

        // === 5. Add Student Details onto Template ===
        const textColor = rgb(0, 0, 0);

        // Example positions → adjust X/Y values as needed to match your template
        const nameFontSize = 10;
        const nameTextWidth = font.widthOfTextAtSize(student.fullName, nameFontSize);
        const nameCenterX = (width - nameTextWidth) / 2;

        firstPage.drawText(student.fullName, {
            x: nameCenterX,   
            y: 511,           
            size: nameFontSize,
            font,
            color: textColor, 
        });

        // Make text color white
        const white = rgb(1, 1, 1);

        // Calculate text width
        const fontSize = 7;
        const textWidth = font.widthOfTextAtSize(student.courseName, fontSize);

        // Center horizontally within the whole page
        const centerX = (width - textWidth) / 2;

        // Draw text centered
        firstPage.drawText(student.courseName, {
            x: centerX,
            y: 543,
            size: fontSize,
            font,
            color: white,
        });

        // Format date (e.g., "19 Sep, 2025")
        const rawDate = new Date(student.date);
        const day = String(rawDate.getDate()).padStart(2, "0");
        const month = rawDate.toLocaleString("en-US", { month: "short" }); // Jan, Feb, Mar...
        const year = rawDate.getFullYear();
        const formattedDate = `${day} ${month}, ${year}`;

        // Then draw it on PDF
        firstPage.drawText(formattedDate, {
            x: 341,
            y: 490,
            size: 8,
            font,
            color: textColor,
        });

        firstPage.drawText(student.certificateNo, {
            x: 367,
            y: 588,
            size: 9,
            font,
            color: textColor,
        });

        // === 6. Place QR Code ===
        firstPage.drawImage(qrImage, {
            x: 345,
            y: 368,
            width: 55,
            height: 55,
        });

        // === 7. Save and Download PDF ===
        const pdfBytes = await pdfDoc.save();

        const blob = new Blob([pdfBytes], { type: "application/pdf" });
        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.download = `${student.fullName}-card.pdf`;
        link.click();

        URL.revokeObjectURL(url);
    } catch (err) {
        console.error("Failed to generate card:", err);
    }
};