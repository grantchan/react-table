function StringFilter({
  state, onChange
}: {
  state: FilterState;
  onChange: (patch: Partial<FilterState>) => void;
}) {
  return (
    <div className="criteria criteria-string">
      <select
        value={state.operator || 'equals'}
        onChange={e => onChange({ operator: e.target.value as FilterState["operator"]})}
      >
        <option value="equals">=</option>
        <option value="contains">contains</option>
      </select>

      <input
        type="text"
        value={state.value || ''}
        onChange={e => onChange({ value: e.target.value })}
      />
    </div>
  )
}

export default StringFilter;