// import React from "react";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// const stats = [
//   { label: "Expos Hosted", value: "50+" },
//   { label: "Verified Exhibitors", value: "1,200+" },
//   { label: "Registered Attendees", value: "25,000+" },
//   { label: "Partner Cities", value: "12" },
// ];

// const features = [
//   {
//     title: "For Organizers",
//     description:
//       "Create expos, allocate booths on interactive floor plans, build schedules, and track real-time analytics from one dashboard.",
//   },
//   {
//     title: "For Exhibitors",
//     description:
//       "Apply online, reserve preferred booths, upload company profiles and catalogs, and connect with organizers and neighboring brands.",
//   },
//   {
//     title: "For Attendees",
//     description:
//       "Discover upcoming expos, search exhibitors by category, bookmark sessions, and get real-time schedule updates.",
//   },
// ];

// const About = () => {
//   return (
//     <section id="about" className="py-16 md:py-24 bg-muted/30">
//       <div className="container mx-auto px-4 space-y-14">
//         {/* Heading */}
//         <div className="max-w-2xl mx-auto text-center space-y-3">
//           <h2 className="text-3xl font-bold tracking-tight">
//             Why Choose EventSphere?
//           </h2>
//           <p className="text-muted-foreground">
//             Traditional expos rely on manual registrations and scattered
//             communication. EventSphere brings organizers, exhibitors, and
//             attendees together in one seamless platform.
//           </p>
//         </div>

//         {/* Stats Strip */}
//         <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
//           {stats.map((item) => (
//             <Card key={item.label} className="text-center">
//               <CardContent className="pt-6">
//                 <div className="text-3xl font-bold tracking-tight">
//                   {item.value}
//                 </div>
//                 <p className="text-sm text-muted-foreground mt-1">
//                   {item.label}
//                 </p>
//               </CardContent>
//             </Card>
//           ))}
//         </div>

//         {/* Role-based Feature Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {features.map((feature) => (
//             <Card key={feature.title}>
//               <CardHeader>
//                 <CardTitle className="text-lg">{feature.title}</CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <p className="text-sm text-muted-foreground leading-relaxed">
//                   {feature.description}
//                 </p>
//               </CardContent>
//             </Card>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default About;

import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";

const stats = [
  { label: "Expos Hosted", value: "50+" },
  { label: "Verified Exhibitors", value: "1,200+" },
  { label: "Registered Attendees", value: "25,000+" },
  { label: "Partner Cities", value: "12" },
];

const features = [
  {
    title: "For Organizers",
    tag: "Manage Expos",
    description:
      "Create expos, allocate booths on interactive floor plans, build schedules, and track real-time analytics from one dashboard.",
  },
  {
    title: "For Exhibitors",
    tag: "Reserve Booths",
    description:
      "Apply online, reserve preferred booths, upload company profiles and catalogs, and connect with organizers and neighboring brands.",
  },
  {
    title: "For Attendees",
    tag: "Explore Events",
    description:
      "Discover upcoming expos, search exhibitors by category, bookmark sessions, and get real-time schedule updates.",
  },
];

const About = () => {
  const [activeCard, setActiveCard] = useState(null);

  return (
    <section id="about" className="py-16 md:py-24 bg-zinc-50 dark:bg-[#191919]">
      <style>{`
        .feature-border {
          transform: rotate(10deg);
        }

        /* Desktop Mouse Hover */
        @media (hover: hover) and (pointer: fine) {
          .stat-card:hover {
            transform: translateY(-6px);
            border-color: #71717a;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
          }

          .dark .stat-card:hover {
            border-color: #a1a1aa;
            box-shadow: 0 10px 28px rgba(255, 255, 255, 0.06);
          }

          .stat-card:hover .stat-shade {
            opacity: 1;
          }

          .stat-card:hover .stat-value {
            transform: scale(1.05);
          }

          .feature-card:hover {
            border-radius: 0;
            transform: scale(1.03);
            box-shadow: 0 12px 28px rgba(0, 0, 0, 0.12);
          }

          .feature-card:hover .feature-border {
            inset: 14px;
            opacity: 1;
            transform: rotate(0deg);
          }

          .feature-card:hover .feature-desc {
            max-height: 160px;
            opacity: 1;
            margin-top: 12px;
          }

          .feature-card:hover .feature-tag {
            opacity: 1;
            letter-spacing: 3px;
          }
        }

        /* Mobile / Touch Tap Active State */
        .feature-card.is-open {
          border-radius: 0;
          transform: scale(1.02);
          box-shadow: 0 12px 28px rgba(0, 0, 0, 0.12);
        }

        .feature-card.is-open .feature-border {
          inset: 14px;
          opacity: 1;
          transform: rotate(0deg);
        }

        .feature-card.is-open .feature-desc {
          max-height: 160px;
          opacity: 1;
          margin-top: 12px;
        }

        .feature-card.is-open .feature-tag {
          opacity: 1;
          letter-spacing: 3px;
        }
      `}</style>

      <div className="container mx-auto px-3 md:px-6 space-y-14">
        <div className="max-w-2xl mx-auto text-center space-y-3">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-[#ecebe4]">
            Why Choose EventSphere?
          </h2>
          <p className="text-zinc-600 dark:text-[#9e9d96]">
            Traditional expos rely on manual registrations and scattered
            communication. EventSphere brings organizers, exhibitors, and
            attendees together in one seamless platform.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((item) => (
            <Card
              key={item.label}
              className="stat-card relative overflow-hidden py-0 text-center bg-gradient-to-b from-white to-zinc-100 dark:from-[#262625] dark:to-[#1d1d1c] border-zinc-300 dark:border-[#343432] shadow-sm transition-all duration-300 active:scale-[0.98]"
            >
              <div className="stat-shade pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-300/60 via-zinc-200/20 to-transparent dark:from-white/12 dark:via-white/[0.04] dark:to-transparent opacity-0 transition-opacity duration-300" />

              <CardContent className="relative z-10 py-7 flex flex-col items-center justify-center">
                <div className="stat-value text-3xl font-bold text-zinc-900 dark:text-white transition-transform duration-300">
                  {item.value}
                </div>
                <p className="text-sm text-zinc-600 dark:text-[#9e9d96] mt-1">
                  {item.label}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const isOpen = activeCard === index;
            return (
              <div
                key={feature.title}
                onClick={() => setActiveCard(isOpen ? null : index)}
                className={`feature-card ${isOpen ? "is-open" : ""} cursor-pointer relative h-[230px] p-8 rounded-xl border border-zinc-300 dark:border-[#323230] bg-gradient-to-br from-white to-zinc-100 dark:from-[#252524] dark:to-[#1c1c1b] flex flex-col items-center justify-center text-center overflow-hidden shadow-sm transition-all duration-700 ease-in-out`}
              >
                <div className="feature-border pointer-events-none absolute inset-0 border border-zinc-600 dark:border-zinc-300 opacity-0 transition-all duration-700 ease-in-out" />

                <div className="relative z-10 w-full">
                  <h3 className="text-xl font-bold text-zinc-900 dark:text-[#ecebe4]">
                    {feature.title}
                  </h3>

                  <p className="feature-desc max-h-0 opacity-0 overflow-hidden text-sm text-zinc-600 dark:text-[#9e9d96] leading-relaxed transition-all duration-700 ease-in-out delay-150">
                    {feature.description}
                  </p>
                </div>

                <span className="feature-tag pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 px-2 bg-zinc-100 dark:bg-[#1c1c1b] text-[9px] font-semibold uppercase tracking-[7px] text-zinc-700 dark:text-zinc-300 opacity-0 whitespace-nowrap transition-all duration-700 ease-in-out delay-150">
                  {feature.tag}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
