import type { CSSProperties } from "react";
import { useLocation } from "react-router-dom";
import { useReducedMotion } from "framer-motion";

const snowflakes = Array.from({ length: 34 }, (_, index) => ({
  left: (index * 37 + 11) % 100,
  size: 2 + ((index * 7) % 5),
  duration: 12 + ((index * 13) % 14),
  delay: -((index * 17) % 24),
  drift: -45 + ((index * 29) % 90),
  opacity: 0.3 + ((index * 11) % 55) / 100,
}));

const lightColors = ["gold", "red", "green", "gold"] as const;
const bulbs = Array.from({ length: 8 }, (_, segment) => {
  const startX = segment * 170 - 20;
  return [0.25, 0.5, 0.75].map((position, bulb) => {
    const x = startX + position * 170;
    const y = (1 - position) ** 2 * 4 + 2 * (1 - position) * position * 56 + position ** 2 * 4;
    return {
      x,
      y,
      color: lightColors[(segment + bulb) % lightColors.length],
      delay: -((segment * 3 + bulb) % 7) * 0.35,
      mobileHidden: bulb !== 1 && segment % 2 === 1,
    };
  });
}).flat();

const ChristmasLights = () => (
  <div className="christmas-lights" aria-hidden="true">
    <svg viewBox="0 0 1200 62" preserveAspectRatio="xMidYMin slice" role="presentation">
      <path
        d="M -20 4 Q 65 56 150 4 Q 235 56 320 4 Q 405 56 490 4 Q 575 56 660 4 Q 745 56 830 4 Q 915 56 1000 4 Q 1085 56 1170 4 Q 1255 56 1340 4"
        className="christmas-cable"
      />
      {bulbs.map((bulb, index) => (
        <g
          key={index}
          transform={`translate(${bulb.x} ${bulb.y})`}
          className={`christmas-bulb christmas-bulb-${bulb.color}`}
          data-mobile-hidden={bulb.mobileHidden}
          style={{ "--bulb-delay": `${bulb.delay}s` } as CSSProperties}
        >
          <line x1="0" y1="0" x2="0" y2="4" className="christmas-socket" />
          <rect x="-2" y="3" width="4" height="3" rx="1" className="christmas-socket" />
          <circle cx="0" cy="10" r="8" className="christmas-bulb-halo" />
          <ellipse cx="0" cy="9" rx="3.5" ry="5" className="christmas-bulb-glass" />
        </g>
      ))}
    </svg>
  </div>
);

const ChristmasEffects = () => {
  const { pathname } = useLocation();
  const reduceMotion = useReducedMotion();
  const isPrivate = pathname === "/login" || pathname.startsWith("/dashboard");

  if (isPrivate) return null;

  return (
    <div className="christmas-scene" aria-hidden="true">
      <ChristmasLights />
      {!reduceMotion && (
        <div className="christmas-snow">
          {snowflakes.map((flake, index) => (
            <span
              key={index}
              className="christmas-snowflake"
              style={{
                left: `${flake.left}%`,
                "--snow-size": `${flake.size}px`,
                "--snow-duration": `${flake.duration}s`,
                "--snow-delay": `${flake.delay}s`,
                "--snow-drift": `${flake.drift}px`,
                "--snow-opacity": flake.opacity,
              } as CSSProperties}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ChristmasEffects;
