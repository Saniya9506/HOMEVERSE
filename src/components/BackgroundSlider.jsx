import { useEffect, useState } from "react";

const images = [
  "/images/villa1.png",
  "/images/villa2.png",
  "/images/villa3.png",
  "/images/villa4.png",
  "/images/villa5.png",
];

function BackgroundSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 -z-10">
      <img
        src={images[current]}
        alt="Villa"
        className="w-full h-full object-cover transition-opacity duration-1000"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>
    </div>
  );
}

export default BackgroundSlider;