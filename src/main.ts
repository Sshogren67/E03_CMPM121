const portrait = document.querySelector<HTMLDivElement>("#portrait")!;
const spin = document.querySelector<HTMLButtonElement>("#spin")!;

// The prototype grew inline. Keep it this way until the refactoring checkpoint.
const face = document.createElementNS("http://www.w3.org/2000/svg", "svg");
face.setAttribute("viewBox", "0 0 200 200");
face.setAttribute("role", "img");
face.setAttribute("aria-label", "A geometric face with triangular eyebrows");

const head = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
head.setAttribute("cx", "100");
head.setAttribute("cy", "100");
head.setAttribute("rx", "78");
head.setAttribute("ry", "86");
head.setAttribute("fill", "#f3cf87");
head.setAttribute("stroke", "#302c29");
head.setAttribute("stroke-width", "4");
face.append(head);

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

// Left eyebrow: 20 triangles
for (let i = 0; i < 20; i++) {
  const triangle = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "polygon",
  );
  const baseX = 48 + i * 2.5;
  const baseY = 65;
  triangle.setAttribute(
    "points",
    `${baseX},${baseY + 6} ${baseX - 3},${baseY} ${baseX + 3},${baseY}`,
  );
  triangle.setAttribute("fill", "#302c29");
  triangle.setAttribute("opacity", "0.9");
  face.append(triangle);
}

// Right eyebrow: 20 triangles
for (let i = 0; i < 20; i++) {
  const triangle = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "polygon",
  );
  const baseX = 152 - i * 2.5;
  const baseY = 65;
  triangle.setAttribute(
    "points",
    `${baseX},${baseY + 6} ${baseX - 3},${baseY} ${baseX + 3},${baseY}`,
  );
  triangle.setAttribute("fill", "#302c29");
  triangle.setAttribute("opacity", "0.9");
  face.append(triangle);
}

// Decorative freckles around face: 30 small triangles
for (let i = 0; i < 30; i++) {
  const angle = (i / 30) * Math.PI * 2;
  const radius = 90;
  const x = 100 + Math.cos(angle) * radius;
  const y = 100 + Math.sin(angle) * radius;

  const freckle = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "polygon",
  );
  freckle.setAttribute("points", `${x},${y + 3} ${x - 2},${y} ${x + 2},${y}`);
  freckle.setAttribute("fill", "#d4a574");
  freckle.setAttribute("opacity", "0.7");
  face.append(freckle);
}

// Top decorative triangles: 20 triangles
for (let i = 0; i < 20; i++) {
  const triangle = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "polygon",
  );
  const baseX = 20 + i * 8;
  const baseY = 15;
  triangle.setAttribute(
    "points",
    `${baseX},${baseY} ${baseX - 4},${baseY + 8} ${baseX + 4},${baseY + 8}`,
  );
  triangle.setAttribute("fill", "#c9a469");
  triangle.setAttribute("opacity", "0.6");
  face.append(triangle);
}

// Bottom decorative triangles: 20 triangles
for (let i = 0; i < 20; i++) {
  const triangle = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "polygon",
  );
  const baseX = 20 + i * 8;
  const baseY = 190;
  triangle.setAttribute(
    "points",
    `${baseX},${baseY} ${baseX - 4},${baseY - 8} ${baseX + 4},${baseY - 8}`,
  );
  triangle.setAttribute("fill", "#c9a469");
  triangle.setAttribute("opacity", "0.6");
  face.append(triangle);
}

// Cheek accent triangles: 15 on left, 15 on right
for (let i = 0; i < 15; i++) {
  const triangle = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "polygon",
  );
  const baseX = 20 + i * 2.5;
  const baseY = 110;
  triangle.setAttribute(
    "points",
    `${baseX},${baseY} ${baseX - 2},${baseY + 4} ${baseX + 2},${baseY + 4}`,
  );
  triangle.setAttribute("fill", "#e8b8a0");
  triangle.setAttribute("opacity", "0.5");
  face.append(triangle);
}

for (let i = 0; i < 15; i++) {
  const triangle = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "polygon",
  );
  const baseX = 160 + i * 2.5;
  const baseY = 110;
  triangle.setAttribute(
    "points",
    `${baseX},${baseY} ${baseX - 2},${baseY + 4} ${baseX + 2},${baseY + 4}`,
  );
  triangle.setAttribute("fill", "#e8b8a0");
  triangle.setAttribute("opacity", "0.5");
  face.append(triangle);
}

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
