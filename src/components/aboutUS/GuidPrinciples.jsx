"use client";
import React, { useState } from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  IconButton,
  Box,
} from "@mui/material";
import { FaPlus, FaMinus } from "react-icons/fa";

const principles = [
  {
    title: "OSH Guiding Principles",
    content: [
      {
        subtitle: "1. Gender Equality",
        text: "We are committed to promoting gender equality in all aspects of our operations, regardless of ethnicity, religion, age, disability, or other factors. OSH ensures that all employees receive equal opportunities for professional growth.",
      },
      {
        subtitle: "2. Compliance with Laws and Policies",
        text: "All actions, agreements, investments, and transactions must align with applicable laws, regulations, and company policies. We strictly avoid any activities that could violate legal or corporate standards.",
      },
      {
        subtitle: "3. Responsible Use of Authority",
        text: "OSH does not tolerate misuse of power for personal gain or favoritism. We reject any form of coercion or exploitation of authority to influence others for benefits, whether monetary or non-monetary.",
      },
      {
        subtitle: "4. Business Integrity",
        text: "We maintain honest and transparent business relationships with clients, suppliers, and partners. All business transactions are conducted fairly, protecting the company’s trade secrets and interests.",
      },
      {
        subtitle: "5. Personal Connections",
        text: "Employees must avoid conflicts of interest in relationships with third parties that may affect the company. Any potential issues should be disclosed to management to maintain integrity.",
      },
      {
        subtitle: "6. Health, Safety, and Environment",
        text: "OSH adheres to international health, safety, and quality standards, encouraging employees to report any unsafe conditions and follow safety procedures to ensure a secure workplace.",
      },
      {
        subtitle: "7. Protection of Company Assets",
        text: "We are committed to safeguarding company assets, including trade secrets and facilities, from misuse or unauthorized access.",
      },
      {
        subtitle: "8. Reporting Unethical Behavior",
        text: "A robust whistle blowing policy is in place, allowing employees to report unethical conduct without fear of retaliation.",
      },
      {
        subtitle: "9. Reputation Management",
        text: "We aim to uphold OSH’s reputation by conducting all business activities with integrity and transparency.",
      },
      {
        subtitle: "10. Environmental Responsibility",
        text: "OSH follows environmental laws and encourages employees to report any potential environmental issues promptly.",
      },
      {
        subtitle: "11. Social Responsibility",
        text: "We contribute to social development initiatives that align with the Sustainable Development Goals, focusing on education, health, environmental protection, and social issues.",
      },
    ],
  },
  {
    title: "OSH Privacy Policy",
    content: [
      {
        subtitle: "Introduction",
        text: "This privacy policy outlines how OHS and its subsidiaries handle data collected via their websites. It explains what information is collected, how it’s used, your options regarding data usage, and how data is protected.",
      },
      {
        subtitle: "Collection, Use, and Sharing of Data",
        text: "OHS owns the data collected through its website and uses it solely for responding to your inquiries. Your information will not be sold or rented, and it will only be shared as needed to fulfill requests, such as shipping orders or verifying training status.",
      },
      {
        subtitle: "Your Control Over Your Data",
        text: "You can opt out of communications at any time and request access to, correction of, or removal of your information. Verification may be required to ensure accuracy.",
      },
      {
        subtitle: "Security",
        text: "We take measures to protect your information both online and offline, including encrypting sensitive data and limiting access to authorized personnel.",
      },
      {
        subtitle: "Registration and Orders",
        text: "To use certain features, you may need to provide contact and payment information for order processing. OHS does not store payment information.",
      },
      {
        subtitle: "Cookies",
        text: "We use cookies for improving your website experience. Cookies are discarded after your session ends, and no permanent cookies are stored on your device.",
      },
      {
        subtitle: "Links and External Websites",
        text: "OHS is not responsible for the privacy practices of other sites linked to our website. We encourage you to read their privacy policies.",
      },
      {
        subtitle: "Surveys and Competitions",
        text: "Participation in surveys and contests is voluntary, and provided information will be used to notify winners and improve our website’s user experience.",
      },
      {
        subtitle: "Policy Updates",
        text: "The privacy policy may be updated at any time, and changes will be posted on this page. We encourage you to review the policy periodically.",
      },
      {
        subtitle: "Contact Information",
        text: "For privacy concerns, contact us at +447476951200 or info@oshtrainings.uk",
      },
    ],
  },
];

const GuidPrinciples = () => {
  const [expanded, setExpanded] = useState(0);

  const handleToggle = (panel) => {
    setExpanded((prev) => (prev === panel ? null : panel));
  };

  return (
    <Box sx={{ width: "100%", maxWidth: "1200px", margin: "0 auto", mb: "40px" }}>
      {principles.map((item, index) => (
        <Accordion
          key={index}
          expanded={expanded === index}
          onChange={() => handleToggle(index)}
        >
          <AccordionSummary
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              background: "#2275AB29",
              color: "#2275AB",
            }}
          >
            <h5 className="text-[16px] font-bold font-nunito">{item.title}</h5>
            <IconButton size="small">
              {expanded === index ? (
                <FaMinus className="text-[#2275AB]" />
              ) : (
                <FaPlus className="text-[#2275AB]" />
              )}
            </IconButton>
          </AccordionSummary>
          <AccordionDetails sx={{ background: "#F2F2F2", padding: "20px 15px" }}>
            {item.content.map((section, idx) => (
              <div key={idx}>
                <h5 className="text-[16px] font-bold font-nunito text-[#444]">
                  {section.subtitle}
                </h5>
                <p className="ms-10 my-[5px] mb-4 text-[16px] font-nunito">
                  {section.text}
                </p>
              </div>
            ))}
          </AccordionDetails>
        </Accordion>
      ))}
    </Box>
  );
};

export default GuidPrinciples;
