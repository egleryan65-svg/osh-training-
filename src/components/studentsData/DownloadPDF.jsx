"use client";
import jsPDF from "jspdf";
import QRCode from "qrcode"; // ← import QR code generator

export const DownloadPDF = async (student) => {
  // Set to A4 size (210mm x 297mm)
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });
  const logo = new Image();
  logo.src = "/pdfLogo.jpg";

  const watermark = new Image();
  watermark.src = "/logo.png";

  logo.onload = async () => {
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    // === Add watermark logo (centered background) ===
    const watermarkWidth = 100;
    const watermarkHeight = 100;
    const watermarkX = (pageWidth - watermarkWidth) / 2;
    const watermarkY = (pageHeight - watermarkHeight) / 2;

    doc.setGState(new doc.GState({ opacity: 0.1 }));
    doc.addImage(
      watermark,
      "PNG",
      watermarkX,
      watermarkY,
      watermarkWidth,
      watermarkHeight
    );
    doc.setGState(new doc.GState({ opacity: 1 }));

    // === Draw Border ===
    doc.setDrawColor(10, 127, 195); // Hex #0A7FC3
    doc.setLineWidth(1);
    doc.rect(10, 10, pageWidth - 20, pageHeight - 20); // Padding 10 from all sides

    // === Top Centered Logo ===
    const imgWidth = 65;
    const imgHeight = 80;
    const imgX = (pageWidth - imgWidth) / 2;
    doc.addImage(logo, "JPEG", imgX, 15, imgWidth, imgHeight);

    // Calculate dynamic positions based on page height
    const startY = 15 + imgHeight + 15; // Start after logo with some margin
    const lineSpacing = 12; // Reduced from original to fit better
    const sectionSpacing = 14; // Spacing between sections

    // === Header & Student Info ===
    doc.setFont("times", "normal");
    doc.setFontSize(16);
    doc.text(
      "This certificate is proudly presented to",
      pageWidth / 2,
      startY,
      {
        align: "center",
      }
    );

    doc.setFont("times", "bold");
    doc.setFontSize(22);
    doc.text(student.fullName, pageWidth / 2, startY + lineSpacing + 3, {
      align: "center",
    });

    doc.setFont("times", "normal");
    doc.setFontSize(16);

    doc.text(
      "in recognition of their successful completion of",
      pageWidth / 2,
      6 + startY + lineSpacing * 2,
      { align: "center" }
    );

    doc.setFont("times", "bold");
    doc.setFontSize(22);

    const maxWidth = pageWidth * 0.8;
    const textWidth = doc.getTextWidth(student.courseName);
    const courseY = 9 + startY + lineSpacing * 3;

    if (textWidth > maxWidth) {
      // Move to the next line using splitTextToSize
      const lines = doc.splitTextToSize(student.courseName, maxWidth);
      doc.text(lines, pageWidth / 2, courseY, {
        align: "center",
      });
    } else {
      doc.text(student.courseName, pageWidth / 2, courseY, {
        align: "center",
      });
    }

    doc.setFont("times", "normal");
    doc.setFontSize(16);
    doc.text(
      "a course approved and validated by",
      pageWidth / 2,
      12 + startY + lineSpacing * 4,
      {
        align: "center",
      }
    );

    doc.setFont("times", "bold");
    doc.setFontSize(22);
    doc.text(
      "OSH Awarding Body United Kingdom",
      pageWidth / 2,
      15 + startY + lineSpacing * 5,
      {
        align: "center",
      }
    );

    doc.setFont("times", "normal");
    doc.setFontSize(16);
    doc.text(
      "is associated with",
      pageWidth / 2,
      18 + startY + lineSpacing * 6,
      { align: "center" }
    );

    doc.setFont("times", "bold");
    doc.setFontSize(20);

    doc.text(
      student.institute ?? "Lead More SMC Pvt Ltd",
      pageWidth / 2,
      21 + startY + lineSpacing * 7,
      { align: "center" }
    );

    // === Bottom Logos, Signature and QR Code ===

    const sideImg = new Image();
    sideImg.src = "/logo.png";

    sideImg.onload = async () => {
      const logoSize = 25;

      const leftLogoX = 17;
      // Position bottom elements 30mm from bottom
      const bottomSectionY = pageHeight - 50;

      doc.addImage(
        sideImg,
        "PNG",
        leftLogoX,
        bottomSectionY,
        logoSize,
        logoSize
      );

      const baseURL = "https://osh-training.vercel.app/verification";
      const queryParams = `full_name=${encodeURIComponent(
        student.fullName
      )}&certificate_no=${encodeURIComponent(student.certificateNo)}`;
      const qrURL = `${baseURL}?${queryParams}`;

      const qrCodeDataURL = await QRCode.toDataURL(qrURL);

      const qrSize = 25;
      const qrX = pageWidth - qrSize - 25;
      doc.addImage(qrCodeDataURL, "PNG", qrX, bottomSectionY, qrSize, qrSize);

      const centerX = pageWidth / 2;
      doc.setFontSize(13);
      doc.setFont("times", "normal");
      doc.text("Signed on behalf of OSH", centerX, bottomSectionY - 18, {
        align: "center",
      });

      const signatureImg = new Image();
      signatureImg.src = "/signature.jpg";

      signatureImg.onload = () => {
        const sigWidth = 30;
        const sigHeight = 15;
        const sigX = (pageWidth - sigWidth) / 2;
        const sigY = bottomSectionY - 13;

        doc.addImage(signatureImg, "JPEG", sigX, sigY, sigWidth, sigHeight);

        doc.setFont("times", "italic");
        doc.text("Chief Executive", centerX, bottomSectionY + 5, {
          align: "center",
        });

        doc.setFont("times", "normal");
        doc.text("Course Organizer", centerX, pageHeight - 22, {
          align: "center",
        });

        // === Footer ===
        doc.setFontSize(13);
        doc.text(`Cert No: ${student.certificateNo}`, 18, pageHeight - 15);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(13);
        doc.text("www.oshtrainings.uk", pageWidth / 2, pageHeight - 15, {
          align: "center",
        });
        const rawDate = new Date(student.date);
        const day = String(rawDate.getDate()).padStart(2, "0");
        const month = rawDate.toLocaleString("en-US", { month: "short" }); // e.g., "Jan"
        const year = rawDate.getFullYear();
        const formattedDate = `${day} ${month}, ${year}`;

        doc.text(`Date: ${formattedDate}`, pageWidth - 57, pageHeight - 15);

        // === Save PDF ===
        doc.save(`${student.fullName}-certificate.pdf`);
      };
    };
  };
};
