import columbiaCoast from "./assets/Columbia St 2.jpeg?no-inline";
import slugLogo from "./assets/Slug Ultimate Logo.jpg?no-inline";

const portrait = document.querySelector<HTMLDivElement>("#portrait")!;
const spin = document.querySelector<HTMLButtonElement>("#spin")!;

function buildFace(): SVGSVGElement {
  const face = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  face.setAttribute("viewBox", "0 0 200 200");
  face.setAttribute("role", "img");
  face.setAttribute(
    "aria-label",
    "A face with a coastal headband and slug badge",
  );

  const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
  const coastClip = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "clipPath",
  );
  coastClip.setAttribute("id", "coast-band-clip");
  const coastClipRect = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "rect",
  );
  coastClipRect.setAttribute("x", "26");
  coastClipRect.setAttribute("y", "35");
  coastClipRect.setAttribute("width", "148");
  coastClipRect.setAttribute("height", "38");
  coastClipRect.setAttribute("rx", "10");
  coastClip.append(coastClipRect);

  const slugClip = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "clipPath",
  );
  slugClip.setAttribute("id", "slug-badge-clip");
  const slugClipCircle = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "circle",
  );
  slugClipCircle.setAttribute("cx", "100");
  slugClipCircle.setAttribute("cy", "54");
  slugClipCircle.setAttribute("r", "20");
  slugClip.append(slugClipCircle);
  defs.append(coastClip, slugClip);
  face.append(defs);

  const head = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "ellipse",
  );
  head.setAttribute("cx", "100");
  head.setAttribute("cy", "100");
  head.setAttribute("rx", "78");
  head.setAttribute("ry", "86");
  head.setAttribute("fill", "#f3cf87");
  head.setAttribute("stroke", "#302c29");
  head.setAttribute("stroke-width", "4");
  face.append(head);

  const coastBand = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "image",
  );
  coastBand.setAttribute("href", columbiaCoast);
  coastBand.setAttribute("x", "26");
  coastBand.setAttribute("y", "35");
  coastBand.setAttribute("width", "148");
  coastBand.setAttribute("height", "38");
  coastBand.setAttribute("preserveAspectRatio", "xMidYMid slice");
  coastBand.setAttribute("clip-path", "url(#coast-band-clip)");
  face.append(coastBand);

  const coastBandBorder = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "rect",
  );
  coastBandBorder.setAttribute("x", "26");
  coastBandBorder.setAttribute("y", "35");
  coastBandBorder.setAttribute("width", "148");
  coastBandBorder.setAttribute("height", "38");
  coastBandBorder.setAttribute("rx", "10");
  coastBandBorder.setAttribute("fill", "none");
  coastBandBorder.setAttribute("stroke", "#302c29");
  coastBandBorder.setAttribute("stroke-width", "2");
  face.append(coastBandBorder);

  const slugBadge = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "image",
  );
  slugBadge.setAttribute("href", slugLogo);
  slugBadge.setAttribute("x", "80");
  slugBadge.setAttribute("y", "34");
  slugBadge.setAttribute("width", "40");
  slugBadge.setAttribute("height", "40");
  slugBadge.setAttribute("preserveAspectRatio", "xMidYMid slice");
  slugBadge.setAttribute("clip-path", "url(#slug-badge-clip)");
  face.append(slugBadge);

  const slugBadgeBorder = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "circle",
  );
  slugBadgeBorder.setAttribute("cx", "100");
  slugBadgeBorder.setAttribute("cy", "54");
  slugBadgeBorder.setAttribute("r", "20");
  slugBadgeBorder.setAttribute("fill", "none");
  slugBadgeBorder.setAttribute("stroke", "#302c29");
  slugBadgeBorder.setAttribute("stroke-width", "2");
  face.append(slugBadgeBorder);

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

  return face;
}

const face = buildFace();
portrait.append(face);

spin.addEventListener("click", () => {
  // Restart rather than accumulate simultaneous animations on repeated clicks.
  for (const animation of face.getAnimations()) animation.cancel();
  face.animate(
    [{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }],
    { duration: 800, easing: "ease-in-out" },
  );
});
