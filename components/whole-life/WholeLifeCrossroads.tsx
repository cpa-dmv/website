
"use client";

import { motion } from "framer-motion";
import {
  CircleHelp,
  HeartHandshake,
  Leaf,
  UsersRound,
  BriefcaseBusiness,
  Landmark,
} from "lucide-react";

const questions = [
  "Is your family prepared for what comes next?",
  "Does your career still support the life you want?",
  "Are your finances aligned with your future?",
];

const benefits = [
  {
    title: "Clarity",
    description: "Clearer decisions",
    icon: Leaf,
  },
  {
    title: "Stronger relationships",
    description: "At every stage",
    icon: UsersRound,
  },
  {
    title: "Purpose",
    description: "A more meaningful life",
    icon: BriefcaseBusiness,
  },
  {
    title: "A brighter tomorrow",
    description: "With the right guidance",
    icon: Landmark,
  },
];

export default function WholeLifeCrossroads() {
  return (
    <section
      id="life-journey"
      className="overflow-hidden bg-white text-[#263f57]"
    >
      {/* MAIN PHOTO SECTION */}
      <div className="relative overflow-hidden">

        {/* Background photograph */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('/images/whole-life/journey-path.jpg')",
          }}
        />

        {/* Photo overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/86 via-white/38 to-white/5" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/12 via-transparent to-white/18" />

        {/* MAIN CONTENT */}
        <div className="relative z-10 mx-auto max-w-[1450px] px-5 py-9 sm:px-7 lg:px-10 lg:py-11">

          <div className="grid items-start gap-8 lg:grid-cols-[0.82fr_1.18fr] xl:grid-cols-[0.8fr_1.2fr] xl:gap-10">

            {/* LEFT CONTENT */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8 }}
              className="relative z-20 max-w-[535px] lg:pt-1 xl:pt-3"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#c87568]/30 bg-white/95 px-4 py-2 shadow-[0_7px_22px_rgba(38,63,87,0.08)] backdrop-blur-md">
                <CircleHelp
                  size={14}
                  className="text-[#c87568]"
                />

                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#a85f4e] sm:text-[11px]">
                  The Midlife Crossroads
                </span>
              </div>

              <h3 className="mt-6 font-display text-[clamp(2.45rem,4.5vw,4.25rem)] font-bold leading-[0.99] tracking-[-0.052em] text-[#173a5d]">
                Around 45, several
                <br />
                chapters can
                <br />
                <span className="text-[#b8664e]">
                  shift at once.
                </span>
              </h3>

              <p className="mt-5 max-w-[490px] text-[15px] leading-7 text-[#4f6276] sm:text-base">
                Careers peak or change, children become independent,
                parents need more support, and retirement begins to feel
                real.
              </p>

              {/* QUESTIONS */}
              <div className="mt-6 space-y-3">
                {questions.map((question, index) => (
                  <motion.div
                    key={question}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.08,
                    }}
                    className="group flex min-h-[65px] items-center justify-between rounded-[17px] border border-white bg-white/95 px-4 shadow-[0_7px_22px_rgba(38,63,87,0.09)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(38,63,87,0.13)] sm:px-5"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#c87568]/12">
                        <CircleHelp
                          size={18}
                          className="text-[#c87568]"
                        />
                      </div>

                      <span className="text-sm font-semibold leading-5 text-[#304960] sm:text-[15px]">
                        {question}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* CLOSING STATEMENT */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="mt-6 flex max-w-[500px] gap-4 border-l-2 border-[#c87568] pl-5"
              >
                <HeartHandshake
                  size={24}
                  strokeWidth={1.8}
                  className="mt-0.5 shrink-0 text-[#c87568]"
                />

                <p className="text-sm leading-6 text-[#536679]">
                  These changes are not a crisis. They are a signal to
                  bring every part of life into one thoughtful plan.
                </p>
              </motion.div>
            </motion.div>

            {/* RIGHT SIDE — GOAL CARD ONLY */}
            <div className="relative min-h-[200px] lg:min-h-[640px]">

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="absolute bottom-0 right-0 z-30"
              >
                <div className="relative w-[280px] sm:w-[320px] lg:w-[360px]">
                </div>
              </motion.div>
            </div>
          </div>

          {/* BENEFITS BAR */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="relative z-40 mt-8 overflow-hidden rounded-[24px] border border-white bg-white/95 shadow-[0_18px_55px_rgba(38,63,87,0.16)] backdrop-blur-xl lg:mt-5"
          >
            <div className="grid grid-cols-2 lg:grid-cols-4">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;

                return (
                  <div
                    key={benefit.title}
                    className={`flex items-center gap-3 px-4 py-4 sm:px-6 lg:px-7 lg:py-5 ${
                      index < benefits.length - 1
                        ? "border-b border-[#263f57]/10 lg:border-b-0 lg:border-r"
                        : ""
                    }`}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#eef2f6]">
                      <Icon
                        size={21}
                        strokeWidth={1.8}
                        className="text-[#173a5d]"
                      />
                    </div>

                    <div>
                      <p className="text-sm font-bold text-[#173a5d]">
                        {benefit.title}
                      </p>

                      <p className="mt-0.5 text-[11px] text-[#718092]">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>

      {/* WHY WHOLE-LIFE PLANNING MATTERS — BOTTOM */}
      <div className="bg-white px-5 pb-10 pt-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="mx-auto max-w-[1000px] text-center">

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-4 flex items-center justify-center gap-4"
          >
            <span className="h-px w-8 bg-[#c87568]" />

            <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#a85f4e] sm:text-[11px]">
              Why Whole-Life Planning Matters
            </span>

            <span className="h-px w-8 bg-[#c87568]" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-display text-[clamp(1.8rem,3.2vw,2.7rem)] font-bold leading-tight tracking-[-0.045em] text-[#173a5d]"
          >
            Life changes rarely happen one at a time.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mx-auto mt-3 max-w-[760px] text-sm leading-6 text-[#657487] sm:text-base"
          >
            The decisions we make about work, money, relationships, and
            family are deeply connected. Good guidance looks at the
            whole picture.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
