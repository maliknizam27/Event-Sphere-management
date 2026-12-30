// import React, { useEffect } from "react";
// import { Link } from "react-router-dom";
// import ScrollExpandMedia from "./ScrollExpandMedia";

// const Hero = () => {
//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);

//   return (
//     <div className="min-h-screen">
//       <ScrollExpandMedia
//         mediaType="image"
//         mediaSrc="/hero-img.jpeg"
//         bgImageSrc="/hero-img.jpeg"
//         title="EventSphere Expos"
//         date="2026 Edition"
//         scrollToExpand="Scroll to Explore"
//         textBlend={false}
//       >
//         <div className="max-w-3xl mx-auto text-center space-y-6">
//           <h1 className="text-4xl md:text-5xl font-bold leading-tight">
//             Discover &amp; Manage Large Scale Expos Seamlessly
//           </h1>
//           <p className="text-base md:text-lg text-muted-foreground">
//             EventSphere connects organizers, exhibitors, and attendees in one
//             unified platform. Explore upcoming expos, reserve booths on
//             interactive floor plans, and never miss a session.
//           </p>
//           <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
//             <Link
//               to="/registerExhibitor"
//               className="btn btn-primary px-6"
//             >
//               Register Your Company
//             </Link>
//           </div>
//         </div>
//       </ScrollExpandMedia>
//     </div>
//   );
// };

// export default Hero;

import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ScrollExpandMedia from "./ScrollExpandMedia";

const Hero = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen">
      <ScrollExpandMedia
        mediaType="image"
        mediaSrc="/hero-img.jpeg"
        bgImageSrc="/hero-img.jpeg"
        title="EventSphere Expos"
        date="2026 Edition"
        scrollToExpand="Scroll to Explore"
        textBlend={false}
      >
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight text-zinc-900 dark:text-[#ecebe4]">
            Discover &amp; Manage Large Scale{" "}
            <span className="bg-gradient-to-r from-[#6b1d2f] via-zinc-800 to-zinc-600 dark:from-[#d97757] dark:via-[#ecebe4] dark:to-zinc-400 bg-clip-text text-transparent">
              Expos Seamlessly
            </span>
          </h1>

          <p className="text-base md:text-lg text-zinc-600 dark:text-[#9e9d96] leading-relaxed">
            EventSphere connects organizers, exhibitors, and attendees in one
            unified platform. Explore upcoming expos, reserve booths on
            interactive floor plans, and never miss a session.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-3">
            <Link
              to="/registerExhibitor"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-zinc-900 dark:bg-[#ecebe4] px-7 py-3.5 text-sm font-semibold text-white dark:text-zinc-950 shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#6b1d2f] dark:hover:bg-[#d97757] dark:hover:text-zinc-950 hover:shadow-lg"
            >
              <span>Register Your Company</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <Link
              to="/registerAttendee"
              className="inline-flex items-center justify-center rounded-full border border-zinc-300 dark:border-[#343432] bg-white/80 dark:bg-[#222221] px-7 py-3.5 text-sm font-semibold text-zinc-800 dark:text-[#ecebe4] transition-all duration-300 hover:-translate-y-0.5 hover:border-zinc-500 dark:hover:border-zinc-400"
            >
              Join as Attendee
            </Link>
          </div>
        </div>
      </ScrollExpandMedia>
    </div>
  );
};

export default Hero;
