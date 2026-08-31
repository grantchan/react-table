import './Switch.css';

function Switch({
  on,
  toggle
}: {
  on: boolean;
  toggle: (state: boolean) => void
}) {
  return (
    <label className="switch">
      <input type="checkbox" checked={on} onChange={(e) => toggle(e.target.checked)}/>
      <span className="slider round"></span>
    </label>
  )
}

export default Switch;