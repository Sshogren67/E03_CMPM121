const portrait = document.querySelector<HTMLDivElement>("#portrait")!;
const spin = document.querySelector<HTMLButtonElement>("#spin")!;

// The prototype grew inline. Keep it this way until the refactoring checkpoint.
const face = document.createElementNS("http://www.w3.org/2000/svg", "svg");
face.setAttribute("viewBox", "0 0 200 200");
face.setAttribute("role", "img");
face.setAttribute("aria-label", "A face with red-to-black gradient hair");

const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
const accentGradient = document.createElementNS(
  "http://www.w3.org/2000/svg",
  "linearGradient",
);
accentGradient.setAttribute("id", "red-to-black");
accentGradient.setAttribute("x1", "0%");
accentGradient.setAttribute("y1", "0%");
accentGradient.setAttribute("x2", "0%");
accentGradient.setAttribute("y2", "100%");
const redStop = document.createElementNS(
  "http://www.w3.org/2000/svg",
  "stop",
);
redStop.setAttribute("offset", "0%");
redStop.setAttribute("stop-color", "#e32636");
const blackStop = document.createElementNS(
  "http://www.w3.org/2000/svg",
  "stop",
);
blackStop.setAttribute("offset", "100%");
blackStop.setAttribute("stop-color", "#000000");
accentGradient.append(redStop, blackStop);
defs.append(accentGradient);
face.append(defs);

const halo = document.createElementNS("http://www.w3.org/2000/svg", "circle");
halo.setAttribute("cx", "100");
halo.setAttribute("cy", "100");
halo.setAttribute("r", "94");
halo.setAttribute("fill", "url(#red-to-black)");
face.append(halo);

const head = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
head.setAttribute("cx", "100");
head.setAttribute("cy", "100");
head.setAttribute("rx", "78");
head.setAttribute("ry", "86");
head.setAttribute("fill", "#f3cf87");
head.setAttribute("stroke", "#302c29");
head.setAttribute("stroke-width", "4");
face.append(head);

const hair = document.createElementNS("http://www.w3.org/2000/svg", "path");
hair.setAttribute(
  "d",
  "M 29 64 C 39 33, 59 20, 84 47 C 101 13, 144 18, 171 64 C 151 53, 137 53, 124 64 C 109 51, 94 51, 81 64 C 64 53, 46 54, 29 64 Z",
);
hair.setAttribute("fill", "url(#red-to-black)");
hair.setAttribute("stroke", "#000000");
hair.setAttribute("stroke-width", "2");
face.append(hair);

const hairDetail = document.createElementNS(
  "http://www.w3.org/2000/svg",
  "path",
);
hairDetail.setAttribute(
  "d",
  "M 48 56 C 57 43, 69 41, 81 51 M 111 42 C 128 31, 145 41, 153 54",
);
hairDetail.setAttribute("fill", "none");
hairDetail.setAttribute("stroke", "url(#red-to-black)");
hairDetail.setAttribute("stroke-width", "3");
hairDetail.setAttribute("stroke-linecap", "round");
face.append(hairDetail);

const leftEye = document.createElementNS(
  "http://www.w3.org/2000/svg",
  "ellipse",
);
leftEye.setAttribute("cx", "72");
leftEye.setAttribute("cy", "82");
leftEye.setAttribute("rx", "6");
leftEye.setAttribute("ry", "9");
leftEye.setAttribute("fill", "#302c29");
face.append(leftEye);

const rightEye = document.createElementNS(
  "http://www.w3.org/2000/svg",
  "ellipse",
);
rightEye.setAttribute("cx", "128");
rightEye.setAttribute("cy", "82");
rightEye.setAttribute("rx", "6");
rightEye.setAttribute("ry", "9");
rightEye.setAttribute("fill", "#302c29");
face.append(rightEye);

const nose = document.createElementNS("http://www.w3.org/2000/svg", "line");
nose.setAttribute("x1", "100");
nose.setAttribute("y1", "96");
nose.setAttribute("x2", "96");
nose.setAttribute("y2", "112");
nose.setAttribute("stroke", "#302c29");
nose.setAttribute("stroke-width", "4");
nose.setAttribute("stroke-linecap", "round");
face.append(nose);

const mouth = document.createElementNS("http://www.w3.org/2000/svg", "line");
mouth.setAttribute("x1", "75");
mouth.setAttribute("y1", "137");
mouth.setAttribute("x2", "125");
mouth.setAttribute("y2", "137");
mouth.setAttribute("stroke", "#302c29");
mouth.setAttribute("stroke-width", "4");
mouth.setAttribute("stroke-linecap", "round");
face.append(mouth);

portrait.append(face);

spin.addEventListener("click", () => {
  // Restart rather than accumulate simultaneous animations on repeated clicks.
  for (const animation of face.getAnimations()) animation.cancel();
  face.animate(
    [{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }],
    { duration: 800, easing: "ease-in-out" },
  );
});
