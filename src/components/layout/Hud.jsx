/** Small live readout of the 3D scene (focused layer, simulated blocked count). */
export default function Hud({ layer, blocked }) {
  return (
    <div className="hud" aria-hidden="true">
      <span>
        Layer <b>{layer}</b>
      </span>
      <span>
        Blocked <b>{blocked}</b> <i>simulated</i>
      </span>
    </div>
  );
}
