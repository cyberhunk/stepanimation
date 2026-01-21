"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import "./HoveService.scss";
import imgicon from "./seach.png";
import Link from "next/link";

const services = [
  {
    id: 1,
    slug: "bookkeeping",
    title: "Bookkeeping",
    desc:       "We keep your financials organized, precise, and up-to-date — so you always have a clear picture of your business performance.",

    button: "Preview Process",
  },
  {
    id: 2,
    slug: "tax-filing-planning",
    title: "Tax Filing <br/> Tax Planning",
    desc:       "We handle federal, state, and local taxes for individuals and businesses — ensuring accurate filings and proactive tax strategies.",

    button: "Explore Automation",
  },
  {
    id: 3,
    slug: "payroll-management",
    title: "Payroll <br/> Management",
    desc:      "We manage payroll end-to-end with precision, compliance, and complete accuracy — so your employees are paid correctly, every time.",

    button: "Discover SaaS",
  },
  {
    id: 4,
    slug: "cfo-financial-advisory",
    title: "CFO & Financial <br/>  Advisory",
    desc:       "Our CFO services give you strategic insights, financial planning, and long-term guidance — without the cost of a full-time CFO.",

    button: "See Examples",
  },
  {
    id: 5,
    slug: "cfo-financial-advisory",
    title: "CFO & Financial <br/>  Advisory",
    desc:       "Our CFO services give you strategic insights, financial planning, and long-term guidance — without the cost of a full-time CFO.",

    button: "See Examples",
  },

];

export default function HoveService() {
  return (
    <section className="what-we-do relative  ">
        <div className="absolute inset-0 pointer-events-none">
        {/* <div className="w-80 h-80 bg-red-100 rounded-full blur-3xl opacity-30 absolute -top-10 -left-10"></div>
        <div className="w-80 h-80 bg-blue-100 rounded-full blur-3xl opacity-30 absolute bottom-0 right-0"></div> */}
      </div>
      <h2 className="what-we-do-title global-heading text-center text-blue-900 text-3xl md:text-4xl  font-bold">
        What <span className="span-2">We</span>{" "}
        <span className="span-3">do.</span>
      </h2>
      <p className="what-we-do-para text-center">
        Discover the challenges we solve across various industries.
      </p>
      <div className="what-we-container">
        <div className="what-we-do-cards mt-7">
          {services.map((service, index) => (
            <motion.div
              className="what-we-do-card relative"
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="what-we-do-white-glow"></div>
              <div className="card-number">
                {String(index + 1).padStart(2, "0")}
              </div>
              <h3
                className="what-we-do-card-title"
                dangerouslySetInnerHTML={{ __html: service.title }}
              />

              {service.desc && (
                <p className="what-we-do-card-desc">{service.desc}</p>
              )}
              <div className="what-we-do-card-footer">
                {/* <hr className="what-we-do-divider" /> */}
                {service.button && (
                  <Link  href={`/service/${service.slug}`} >
                    <button className="what-we-do-card-button flex items-center gap-1 relative ">
                      <Image
                        className="what-we-do-icon"
                        src={imgicon}
                        alt="srch icon"
                        height={35}
                        width={35}
                      />
                      <span className="inline-block"> Explore Now</span>
                    </button>
                  </Link>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>


      
    </section>
  );
}
