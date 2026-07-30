import './fx.css';

/**
 * Cinema letterbox bars. Slide in whenever `document.body.dataset.cinema`
 * is set to "1" (toggled by scroll scenes) — pure CSS transition.
 */
export function Letterbox() {
  return (
    <div aria-hidden>
      <div className="letterbox letterbox--top" />
      <div className="letterbox letterbox--bottom" />
    </div>
  );
}
