// TEKNIKA 3D - detik film saat ini (bisa dipakai di dalam kanvas 3D maupun overlay).
import { useCurrentFrame, useVideoConfig } from "remotion";
export const useT = () => { const f = useCurrentFrame(); const { fps } = useVideoConfig(); return f / fps; };
