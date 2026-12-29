/**
 * The slightly rough, grainy print on the line artwork, matching the Noise and
 * Texture effects in the Figma file. Used from CSS as url(#print).
 */
export default function PrintFilter() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <filter id="print" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        {/* Roughen the edges. */}
        <feTurbulence type="fractalNoise" baseFrequency="0.67" numOctaves="3" result="texture" />
        <feDisplacementMap
          in="SourceGraphic"
          in2="texture"
          scale="1.6"
          xChannelSelector="R"
          yChannelSelector="G"
          result="rough"
        />
        {/* Speckle the ink with faint dark grain. */}
        <feTurbulence type="fractalNoise" baseFrequency="1.25" numOctaves="2" seed="3" />
        <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 1.2 0 0 -0.5" result="grain" />
        <feComposite in="grain" in2="rough" operator="in" />
        <feMerge>
          <feMergeNode in="rough" />
          <feMergeNode />
        </feMerge>
      </filter>
    </svg>
  );
}
