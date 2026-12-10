import { useEffect, useRef } from "react";

/* ============ CUSTOMIZE YOUR CHARACTER HERE ============ */
const AVATAR = {
  skin: "#df965f",
  hair: "#1B1B1B",
  shirt: "#50a9cf",
  pants: "#3B3F63",
  shoes: "#F4F4F4",
  glasses: false, // true = adds round glasses
  glassesColor: "#1A1C2C",
};
/* ========================================================= */

// Each character is one pixel:  H hair, S skin, E eye, G glasses, M mouth,
// T shirt, P pants, B shoes, "." = empty
const BODY = [
  "....HHHHHH....",
  "...HHHHHHHH...",
  "..HHHHHHHHHH..",
  "..HSSSSSSSSH..",
  "..SGEGSSGEGS..",
  "..SSSSSSSSSS..",
  "..SSSSMMSSSS..",
  "...SSSSSSSS...",
  "......SS......",
  "...TTTTTTTT...",
  "..TTTTTTTTTT..",
  "..TTTTTTTTTT..",
  "..STTTTTTTTS..",
  "...TTTTTTTT...",
  "...PPPPPPPP...",
];
const LEGS_A = [
  "...PPP..PPP...",
  "...PPP..PPP...",
  "...PPP..PPP...",
  "..BBBB..BBBB..",
];
const LEGS_B = [
  "....PPPPPP....",
  "....PPPPPP....",
  "....PPPPPP....",
  "...BBBBBBBB...",
];

function pixels(rows, palette, startY = 0) {
  const out = [];
  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      if (ch === ".") { x++; continue; }
      let w = 1;
      while (row[x + w] === ch) w++;
      out.push(
        <rect key={startY + y + "-" + x} x={x} y={startY + y} width={w} height={1} fill={palette[ch]} />
      );
      x += w;
    }
  });
  return out;
}

export default function PixelMe({ name = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    let timer;
    const update = (moving) => {
      const el = ref.current;
      if (!el) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      el.style.setProperty("--p", p.toFixed(4));
      el.classList.toggle("greeting", window.scrollY < 60);
      if (moving) {
        el.classList.add("walking");
        clearTimeout(timer);
        timer = setTimeout(() => el.classList.remove("walking"), 160);
      }
    };
    const onScroll = () => update(true);
    update(false);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      clearTimeout(timer);
    };
  }, []);

  const palette = {
    H: AVATAR.hair,
    S: AVATAR.skin,
    E: "#1A1C2C",
    G: AVATAR.glasses ? AVATAR.glassesColor : AVATAR.skin,
    M: "#8C3B3B",
    T: AVATAR.shirt,
    P: AVATAR.pants,
    B: AVATAR.shoes,
  };

  return (
    <div className="pixel-me" ref={ref} aria-hidden="true">
      <div className="bubble">Hi{name ? ", I’m " + name : ""}!</div>
      <svg viewBox="0 0 14 19" xmlns="http://www.w3.org/2000/svg" shapeRendering="crispEdges">
        {pixels(BODY, palette)}
        <g className="legs-a">{pixels(LEGS_A, palette, BODY.length)}</g>
        <g className="legs-b">{pixels(LEGS_B, palette, BODY.length)}</g>
      </svg>
    </div>
  );
}