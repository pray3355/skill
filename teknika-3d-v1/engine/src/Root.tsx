import React from "react";
import { Composition } from "remotion";
import P from "./project.json";
import { Film, LENGTH } from "./film/Film";

// Satu komposisi saja: "Film". Ukuran & fps dari project.json, panjang dari jam naskah film (atau durasi VO).
export const Root: React.FC = () => <>
  <Composition id="Film" component={Film} width={P.width} height={P.height} fps={P.fps}
    durationInFrames={Math.max(1, Math.ceil(LENGTH * P.fps))} />
</>;
