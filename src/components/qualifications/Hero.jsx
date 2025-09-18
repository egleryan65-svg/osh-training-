"use client";
import React, { useState } from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  IconButton,
  Box,
} from "@mui/material";
import { FaPlus, FaMinus, FaAngleDoubleRight } from "react-icons/fa";

const principles = [
  {
    title: "Occupational Health and Safety",
    content: [
      {
        course1: "Level 1 Award in Basic Health and Safety Awareness",
        course2: "Level 2 Award in Health and Safety at Workplace",
        course3: "Level 2 Award in Managing Safely",
        course4: "Level 2 Award in Risk Assessment",
        course5: "Level 2 Award in Manual Handling Safety",
        course6: "Level 2 Award in COSHH",
        course7: "Level 3 Certificate in Health and Safety at Workplace",
        course8: "Level 3 Certificate in Risk Management",
        course9: "Level 4 Diploma in Occupational Health and Safety",
        course10: "Level 5 Diploma in Occupational Health and Safety",
        course11: "Level 6 Diploma in Occupational Health and Safety",
        course12: "Level 4 Diploma in Occupational Health and Safety",
        course13: "Level 2 Award in Confined Space Safety",
        course14: "Level 2 Award in Construction Safety Standards",
        course15: "Level 3 Certificate in Construction Safety",
        course16: "Level 4 Diploma in Construction Project Management",
        course17: "Level 1 Award in Ergonomics",
        course18: "Level 2 Award in Ergonomics",
        course19: "Level 2 Award in Electrical Safety",
        course20: "Level 3 Certificate in Electrical Safety",
        course21: "Level 2 Award in Process Safety Management",
        course22: "Level 3 Certificate in Process Safety Management",
        course23: "Level 4 Diploma in Process Safety Management",
        course24: "Train the Trainer",
        course25: "Certified Safety Professional",
        course26: "HSE Supervisor (Health, Safety & Environment)",
        course27: "Certified Master Trainer",
        course28: "Scaffold Towering and Code Practices",
        course29: "Lifting and Rigging tools Inspector",
        course30: "HAZOP Leader",
        course31: "Scaffold Inspector",
        course32: "Construction Safety Specialist",
        course33: "Permit to Work System",
        course34: "Office Ergonomics Specialist (OES)",
        course35: "Occupational Health Manager",
        course36: "Stress Management",
        course37: "Hole Watcher",
        course38: "Permit Receiver",
        course39: "Incident Investigation and RCA",
        course40: "Accident Investigation",
        course41: "Construction Safety Management",
        course42: "Defensive Driving",
        course43: "Safe Driving",
        course44: "Safe Excavation Expert",
        course45: "General Electrical Safety",
        course46: "Electrical Safety Specialist",
        course47: "Job Safety Analysis",
        course48: "Flagman Safety Training",
        course49: "Rigging and Lifting Supervisor",
        course50: "Authorized Gas Tester (AGT)",
        course51: "Work at Height",
        course52: "Level 2 Award in Chemical Safety at Workplace",
        course54: "Level 2 Award in Hazard Communication (HAZCOM)",
        course55: "Certified Industrial Hygienist",
        course56: "Emergency Response & Rescue",
        course57: "Working Safely",
        course58: "Level 3 Award in Health & Safety at the Workplace",
        course59: "General Safety & Health",
        course60: "OSH Managing Safely ",
        course61: "OHS Working Safely",
        course62: "Construction Safety Manual",
        course63: "Safe Work Permit System",
        course64: "Confined Space Entry Supervisor",
      },
    ],
  },
  {
    title: "Fire Safety & First Aid",
    content: [
      {
        course1: "Level 1 Award in Basic Fire Awareness",
        course2: "Level 2 Award in Fire Safety",
        course3: "Level 2 Award in Fire Team Member",
        course4: "Level 3 Certificate in Fire Safety Management",
        course5: "Level 3 Certificate in Fire Risk Assessment & Controls",
        course6: "Level 4 Diploma in Fire Safety & Risk Management",
        course7: "Fire Watcher",
        course8: "Fire Marshall",
        course9: "Fire Warden",
        course10: "Fire Fighter-I (NFPA -1001)",
        course11: "Certified Fire Inspector I",
        course12: "Train the Trainer – Fire Safety",
        course13: "Basic Life Support (BLS)",
        course14: "Hospital Safety Specialist",
        course15: "Level 1 Award in First Aid Basics Fire Safety & First Aid",
        course16:
          "Level 2 Award in First Aid at Workplace Fire Safety & First Aid",
        course17:
          "Level 2 Award in Emergency First aid at workplace Fire Safety & First Aid",
        course18:
          "Level 2 Award in Paediatric First Aid Fire Safety & First Aid",
        course19:
          "Level 3 Certificate in First Aid & CPR Fire Safety & First Aid",
        course20: "Train the Trainer – First Aid",
        course21: "First Aid & Emergency Response",
        course22: "Level 2 Award in Fire Risk Assessment & Control",
      },
    ],
  },
  {
    title: "Business and Administration Management",
    content: [
      {
        course1: "Level 2 Award in Supply Chain Management",
        course2: "Level 3 Certificate in Supply Chain Management",
        course3: "Level 4 Diploma in Supply Chain Management",
        course4: "Level 2 Award in Customer Services",
        course5: "Level 3 Certificate in Customer Support & Services",
        course6: "Level 2 Award in Team Leading",
        course7: "Level 2 Award in Strategic Management",
        course8: "Level 2 Award in Business Administration",
        course9: "Level 2 Award in Marketing Management",
        course10: "Level 3 Certificate in Marketing Management",
        course11: "Level 4 Diploma in Marketing Management",
        course12: "Level 2 Award in IT User Skills",
        course13: "Level 3 Certificate in IT User Skills",
        course14: "Level 2 Award in Business Management",
        course15: "Level 3 Certificate in Business Management",
        course16: "Level 4 Diploma in Business Management",
        course17: "Level 4 Diploma in Accounting & Business",
        course18: "Business & Administration Manager",
        course19: "Business Operations Manager",
        course20: "Global Supply Chain Manager",
        course21: "Digital Marketing Manager",
        course22:
          "Level 3 Certificate in Inventory Control and Warehouse Management",
        course23: "Diploma in Hospital Management & Administration",
        course24: "Human Resource Development",
        course25: "Professional Document Controller",
        course26: "Certified Change Management Professional (CCMP)",
        course27: "HSE Document & Management System",
        course28: "Business and Administration Management",
        course29: "Certified Project Management Professional",
        course30: "Certified Maintenance & Reliability Professional",

      },
    ],
  },
  {
    title: "Food Catering & Hospitality Management",
    content: [
      {
        course1: "Level 1 Award in Food Safety Basics",
        course2: "Level 2 Award in General Food Safety",
        course3: "Level 2 Award in Food Safety Catering",
        course4: "Level 2 Award in Food Safety Manufacturing",
        course5: "Level 2 Award in Food Safety Retail",
        course6: "Level 2 Award in Principles of HACCP",
        course7: "Level 3 Certificate in Food Safety Supervision for Catering",
        course8:
          "Level 3 Certificate in Food Safety Supervision for Manufacturing",
        course9: "Level 3 Certificate in Food Safety for Retail",
        course10: "Level 4 Diploma in Food Safety Management",
        course11: "Level 3 Certificate in HACCP",
        course12: "Level 3 Certificate in Hotel Management",
        course13: "Level 4 Diploma in Hospitality & Hotel Management",
        course14: "Level 4 Diploma in Tourism & Hospitality Management",
        course15: "Level 3 Certificate in Food Supply Chain Management",
        course16: "Level 2 Award in Bakery",
        course17: "Level 2 Award in Butchery",
        course18: "Level 3 Diploma in Laboratory Technician",
        course19:
          "Level 3 Certificate in Hospitality Management & Food Catering",
        course20: "Level 3 Certificate in Food Safety & Hygiene",
        course21: "Level 3 Award in HACCP",
        course22: "Food Safety & HACCP",
        course22: "Level 2 Award in Food Safety",
      },
    ],
  },
  {
    title: "Oil & Gas Industry",
    content: [
      {
        course1: "Level 2 Award in Oil & Gas Safety",
        course2: "Oil Rig Safety Professional",
        course3: "Level 3 Certificate in Offshore Rig Safety",
        course4: "Level 3 Certificate in Oil & Gas Operational Safety",
        course5: "Hydrogen Sulphide (H2S) Safety",
        course6: "Level 2 Award in Ammonia Safety",
        course7: "Level 3 Certificate in Ammonia Operations & Safety",
        course8: "Oil & Gas Well Control and Equipment",
        course9: "Fundamentals of Flow Measurement",
        course10: "Authorized Gas Tester",
        course11: "Health and Safety Management in Oil & Gas",
        course12: "Well Site Supervisor Training",
        course13: "Level 2 Award in Drilling Well Basics",
        course14: "Level 3 Certificate in Drilling Well Control",
        course15: "Level 2 Award in Petrochemical Safety Basics",
        course16: "Level 3 Certificate in Petrochemical Safety",
        course17: "Level 3 Certificate in Marine & Offshore Safety",
        course18: "Well Intervention Pressure Control",
        course19: "Train the Trainer – Oil & Gas",
        course20: "Oilfield Safety Training",
        course21: "Train the Trainer – Oil & Gas",
      },
    ],
  },
  {
    title: "ISO Management Systems",
    content: [
      {
        course1: "ISO 9001:2015 (QMS) Lead Auditor Course",
        course2: "ISO 45001:2018 (OHSMS) Lead Auditor Course",
        course3: "ISO 14001:2015 (EMS) Lead Auditor Course",
        course4: "ISO 22000:2018 (FSMS) Lead Auditor Course",
        course5: "ISO 27001:2022 (ISMS) Lead Auditor Course",
        course6: "ISO 50001:2018 (EnMS) Lead Auditor Course",
        course7: "ISO AS9100:2016 (Aerospace-QMS) Lead Auditor Course",
        course8: "ISO/IEC 42001:2023 (AiMS) Lead Auditor Course",
        course9: "ISO 14064-1:2018 (GHG) Lead Auditor Course",
        course10: "ISO 14068-1:2023 (CCM) Lead Auditor Course",
        course11: "Lean Six Sigma Auditor Course",
        course12: "ISO Internal Auditor (9001, 14001, 45001)",
      },
    ],
  },
  {
    title: "Construction & Industrial Safety",
    content: [
      {
        course1: "Scaffold Safety Training",
        course2: "Excavation Safety",
        course3: "Work at Heights",
        course4: "Confined Space",
      },
    ],
  },
  {
    title: "Environmental Management",
    content: [
      {
        course1: "Level 2 Award in Climate Change Adaptation",
        course2: "Level 3 Certificate in Climate Change Adaptation",
        course3: "Level 2 Award in Environmental Practices & Principles",
        course4: "Level 3 Certificate in Environmental Management",
        course5: "Level 2 Award in Environmental Impact Assessment",
        course6: "Level 3 Certificate in Environmental Sustainability",
        course7: "Level 4 Diploma in Environmental Management & Compliance",
        course8: "Environmental Quality Analyst",
        course9: "Environmental Monitoring & Impact Assessment",
        course10: "Basics of Environmental Awareness",
        course11: "Environmental Protection & Management",
      },
    ],
  },
  {
    title: "Engineering & Manufacturing Industry",
    content: [
      {
        course1: "Level 2 Award in Retail Operations",
        course2: "Level 3 Certificate in Supply Chain Practice",
        course3: "Welding & Joining Technician",
        course4: "Diploma in Advance Welding & Joining Technologies",
        course5: "Diploma in Fundamentals of Manufacturing Processes",
        course6: "Diploma in Electrical Trade",
        course7: "Low & High Voltage Authorized Person",
        course8: "International Diploma in Electrical Engineering Technology",
        course9: "International Diploma in Mechanical Engineering Technology",
        course10: "International Diploma in Civil Engineering Technology",
        course11: "Process Automation & Control Optimization (PACO)",
        course12: "Certified Pressure Vessel Safety Inspector",
        course13: "Pressure Vessel and Boiler Safety",
        course14: "Certified Quality Manager",
        course15: "Certified Painting & Coating Inspector",
        course16:
          "Level 3 Diploma in Quality Assurance & Quality Control (QA/QC – Civil)",
        course17:
          "Level 3 Diploma in Quality Assurance & Quality Control (QA/QC – Mechanical)",
        course18:
          "Level 3 Diploma in Quality Assurance & Quality Control (QA/QC – Electrical)",
          course19: "Scaffold Safety Training",
          course20: "Excavation Safety",
          course21: "Rigging & Lifting Safety",
          course22: "Certified Rigger – Level 1 ",
          course23: "Certified Rigger – Level 2 ",
          course24: "Certified Rigger – Level 3",
      },
    ],
  },
];

const Hero = () => {
  const [expanded, setExpanded] = useState(
    Array(principles.length).fill(true) // All open by default
  );

  const handleToggle = (index) => {
    setExpanded((prev) => prev.map((item, i) => (i === index ? !item : item)));
  };

  return (
    <div>
      <div className="py-[60px] bg-[#0A7FC3] rounded-b-[50px] mb-5">
        <h3 className="text-center text-white text-[28px]  md:text-[38px]  font-semibold ">
          Courses
        </h3>
      </div>
      <div className="max-w-[1200px] mx-auto mb-[40px]">
        <div>
          <h3 className=" uppercase text-[#2275AB] my-[40px] text-[28px] md:text-[38px] font-semibold text-center">
            POPULAR TRAINING CATEGORIES
          </h3>
        </div>
        <Box
          sx={{
            width: "100%",
            maxWidth: "1200px",
            margin: "0 auto",
            mb: "40px",
          }}
        >
          {principles.map((item, index) => (
            <Accordion
              key={index}
              expanded={expanded[index]}
              onChange={() => handleToggle(index)}
              sx={{ marginBottom: "30px" }}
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
                <h5 className="text-[22px] font-semibold Titillium-Web">
                  {item.title}
                </h5>
                <IconButton size="small">
                  {expanded === index ? (
                    <FaMinus className="text-[#2275AB]" />
                  ) : (
                    <FaPlus className="text-[#2275AB]" />
                  )}
                </IconButton>
              </AccordionSummary>
              <AccordionDetails
                sx={{ background: "#F2F2F2", padding: "10px 15px" }}
              >
                {item.content.map((section, idx) => (
                  <div className=" text-[#444] font-nunito" key={idx}>
                    {Object.values(section)
                      .filter((course) => course && course.trim() !== "")
                      .map((course, i) => (
                        <h5
                          key={i}
                          className="text-[16px] font-medium font-nunito flex gap-2 my-2"
                        >
                          <FaAngleDoubleRight className="mt-1" />
                          {course}
                        </h5>
                      ))}
                  </div>
                ))}
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>
      </div>
    </div>
  );
};

export default Hero;
