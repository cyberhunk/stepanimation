// eor
import { GiProcessor } from "react-icons/gi"; //process
import { RiTeamFill } from "react-icons/ri"; //team
import { TiFlowChildren } from "react-icons/ti"; // flwo
import { TbCalendarFilled } from "react-icons/tb"; // one
import { IoDiamondOutline } from "react-icons/io5"; // diomong

//
// off hsore
import { PiSlideshowBold } from "react-icons/pi"; // multiscreen
import { FaCheckDouble } from "react-icons/fa"; // approve
import { TbDeviceVisionProFilled } from "react-icons/tb";
// gcc
import { FaWeightScale } from "react-icons/fa6";

export const stepData = [
  // home
  {
    heading: `<span className="pill-btn text-red-500"> Process </span>  that <br/> Simplify the Journey`,
    para: "Intellgus follows a structured, transparent process to simplify Offshore Accounting—ensuring seamless onboarding, clear communication, <br/> strong governance, and consistent delivery aligned with your business goals.",
    card: [
      {
        id: 1,
        component: "Discovery",
        step: "01",
        title: "Discovery Call",
        description:
          "We understand your process, tools, workload, and team needs.",
      },
      {
        id: 2,
        component: "Planning",
        step: "02",
        title: "Role Mapping & Planning",
        description:
          "We define roles, responsibilities, KPIs, and workflow alignment.",
      },
      {
        id: 3,
        component: "Hiring",
        step: "03",
        title: "Talent Sourcing & Team Setup",
        description:
          "We recruit, interview, and deploy skilled professionals based on your exact requirements.",
      },
      {
        id: 4,
        component: "Onboarding",
        step: "04",
        title: "Onboarding & Compliance Setup",
        description:
          "Your offshore team is onboarded with tools, systems, compliance, and workflows.",
      },
      {
        id: 5,
        component: "Management",
        step: "05",
        title: "Ongoing Management & Reporting",
        description:
          "We manage performance, quality control, and provide regular reporting.",
      },
    ],
    message:
      "  You manage the work. <br /> We manage the employee. <br /> That’s the Intellgus advantage.",
  },

  // eor
  {
    heading: "How EOR Works",
    para: "Intellgus EOR simplifies global hiring by managing compliance, payroll, and HR, enabling you to build teams quickly, legally, and confidently <br/> without entity setup requirements.",
    card: [
      {
        id: 1,
        step: "01",
        title: "You Tell Us Who You Need",
        description: "We define the role, skillset, KPIs, tools, and workflow.",
      },
      {
        id: 2,
        step: "02",
        title: "We Source, Test & Select Talent",
        description:
          "All candidates pass accounting and tool-based assessments.",
      },
      {
        id: 3,
        step: "03",
        title: "We Hire Them Legally (EOR Model)",
        description:
          "You avoid entity setup, India compliance, and legal filings.",
      },
      {
        id: 4,
        step: "04",
        title: "Your Account Starts Working for You",
        description: "Fully aligned with US hours, trained on your process.",
      },
      {
        id: 5,
        step: "05",
        title: "We Manage Everything Else",
        description:
          "HR, payroll, compliance, retention, performance management.",
      },
    ],
    message:
      "  You manage the work. <br /> We manage the employee. <br /> That’s the EOR advantage.",
  },

  //   outsouce
  {
    heading: "How Outsource Works",
    para: "Our Outsourcing process ensures smooth transition, dedicated accounting pods, strict quality checks, and ongoing optimization—delivering <br/> accurate, compliant, and scalable accounting support without operational disruption.",
    card: [
      {
        id: 1,
        step: "01",
        title: "Process Audit & Requirement Mapping",
        description:
          "We understand your current workflow, bottlenecks, and exact needs.",
      },
      {
        id: 2,
        step: "02",
        title: "Build Your Dedicated Accounting Pod",
        description: "We assign accountants, reviewers, and a project lead.",
      },
      {
        id: 3,
        step: "03",
        title: "Workflow Setup & Tool Integration",
        description:
          "Standardized processes, SOPs, access control, and security.",
      },
      {
        id: 4,
        step: "04",
        title: "Go Live With Daily/Weekly Execution",
        description:
          "Your accounting functions start running smoothly from Day 1.",
      },
      {
        id: 5,
        step: "05",
        title: "Continuous Quality Review",
        description:
          "Senior reviewer + auditor ensures accuracy and timeliness.",
      },
    ],
    message:
      "  You manage the work. <br /> We manage the employee. <br /> That’s the Outsource advantage.",
  },

  //  off shore
  {
    heading: "How we Build & Manage <br/> your Offshore Team",
    para: "We build and manage Offshore accounting teams through structured hiring, rigorous screening, transparent approvals, and ongoing governance—ensuring <br/> performance, compliance, and alignment with your operations.",
    card: [
      {
        id: 1,
        step: "01",
        title: "Requirement Mapping",
        description:
          "We define roles, tools, KPIs, timeline coverage, and reporting expectations.",
      },
      {
        id: 2,
        icon: "PiSlideshowBold",

        step: "02",
        title: "Talent Sourcing & Multi-Stage Screening",
        description:
          "Accounting test, tool proficiency checks, communication assessments, and background verification.",
      },
      {
        icon: <FaCheckDouble className="icon text-white text-xl" />,

        id: 3,
        step: "03",
        title: "You Approve the Final Candidates",
        description: "You choose who joins your team.",
      },
      {
        id: 4,
        step: "04",
        title: "Offshore Team Setup",
        description:
          "Secure workspace, access setup, compliance, and onboarding.",
      },
      {
        id: 5,
        icon: <TbDeviceVisionProFilled className="icon text-white text-xl" />,

        step: "05",
        title: "Daily Supervision & QA",
        description:
          "Dedicated Team Lead monitors quality, speed, and accuracy.",
      },
    ],
    message:
      "  You manage the work. <br /> We manage the employee. <br /> That’s the Offshore advantage.",
  },

  // GCC
  {
    heading: "How our GCC Setup works",
    para: "Intellgus designs and builds GCCs through structured planning, vetted talent, client-led approvals, and scalable operations—delivering long-term control, <br/> compliance, and performance aligned with global growth.",
    card: [
      {
        id: 1,
        step: "01",
        title: "Requirement Mapping",
        description:
          "We define roles, tools, KPIs, timeline coverage, and reporting expectations.",
      },
      {
        id: 2,
        step: "02",
        title: "Talent Sourcing & Multi-Stage Screening",
        description:
          "Accounting test, tool proficiency checks, communication assessments, and background verification.",
      },
      {
        id: 3,
        step: "03",
        title: "You Approve the Final Candidates",
        description: "You choose who joins your team.",
      },
      {
        id: 4,
        step: "04",
        title: "Offshore Team Setup",
        description:
          "Secure workspace, access setup, compliance, and onboarding.",
      },
      {
        id: 5,
        step: "05",
        title: "Daily Supervision & QA",
        description:
          "Dedicated Team Lead monitors quality, speed, and accuracy.",
      },
    ],
    message:
      "  You manage the work. <br /> We manage the employee. <br /> That’s the GCC advantage.",
  },
];
