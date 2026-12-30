import React, { useEffect, useState } from "react";

const Preloader = () => {
  const [zoom, setZoom] = useState(false);
  const [hide, setHide] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setZoom(true), 400);
    const t2 = setTimeout(() => setHide(true), 2300);
    const t3 = setTimeout(() => setDone(true), 3600);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  if (done) return null;

  return (
    <div
      style={{ zIndex: 9999 }}
      className={`fixed inset-0 flex items-center justify-center bg-[#f6f4f0] transition-transform duration-1000 ease-in-out ${
        hide ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <img
        src="/ESM.png"
        alt="EventSphere"
        className={`w-64 sm:w-80 md:w-96 transition-all duration-1000 ease-out ${
          zoom ? "scale-100 opacity-100" : "scale-150 opacity-0"
        }`}
      />
    </div>
  );
};

export default Preloader;
