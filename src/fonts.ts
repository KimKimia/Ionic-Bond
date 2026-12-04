// Fonts are stored inside the project (public/fonts) so rendering never needs the internet.
// Poppins - SIL Open Font License 1.1 (see public/fonts/OFL.txt).
// Note: Poppins has no superscript +/- glyphs, so charges are written with <Chem /> (see Chem.tsx).
import { useEffect, useState } from "react";
import { continueRender, delayRender, staticFile } from "remotion";

export const fontFamily = "Poppins";

const weights = ["500", "700"] as const;
const handle = delayRender("Loading local Poppins fonts");
export const fontsReady: Promise<void> = Promise.all(
  weights.map((w) => {
    const face = new FontFace(fontFamily, `url(${staticFile(`fonts/Poppins-${w}.ttf`)})`, { weight: w });
    return face.load().then((f) => {
      document.fonts.add(f);
    });
  }),
)
  .then(() => continueRender(handle))
  .catch((err) => {
    console.error(err);
    continueRender(handle);
  });

// For canvas-drawn text (e.g. labels on 3D nuclei): re-render once fonts are loaded.
export const useFontsReady = () => {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let alive = true;
    fontsReady.then(() => alive && setReady(true));
    return () => {
      alive = false;
    };
  }, []);
  return ready;
};
