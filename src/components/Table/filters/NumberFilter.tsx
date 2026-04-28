
function NumberFilter({
  state, onChange
}: {
  state: FilterState;
  onChange: (patch: Partial<FilterState>) => void;
}) {
  return (
    <div className="criteria criteria-number">
      <select
        value={ state.operator || 'equals'}
        onChange={e => onChange({ operator: e.target.value as FilterState["operator"]})}
      >
        <option value="equals">=</option>
        <option value="more">&gt;=</option>
        <option value="less">&lt;=</option>
      </select>

      <input
        type="number"
        value={ state.value || '' }
        onChange={ e => onChange({ value: e.target.value })}
      />
    </div>
  )
}

export default NumberFilter;