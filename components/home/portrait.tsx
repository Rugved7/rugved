/**
 * Me, as pixels. The picture is public/me/dark.png or light.png (one image pixel per sprite pixel),
 * picked in home.css, and blown up with hard edges.
 */
export function Portrait() {
  return (
    <div className="portrait-window" aria-hidden>
      <div className="portrait">
        {/* eyelids, shown for a moment every few seconds */}
        <svg viewBox="0 0 162 215" shapeRendering="crispEdges" className="blink">
          <path d="M57 43h13v6h-13zM79 42h13v6h-13z" className="lid" />
          <path d="M58 48h11v1h-11zM80 47h11v1h-11z" className="lash" />
        </svg>
      </div>
    </div>
  );
}
