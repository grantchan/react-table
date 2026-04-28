function DateFilter({
  state, onChange
}: {
  state: FilterState;
  onChange: (patch: Partial<FilterState>) => void
}) {
  return (
    <div className="criteria criteria-date">
      <label>
        before: 
        <input
          type="date"
          value={state.before || ''}
          onChange={e => onChange({ before: e.target.value })}
        />
      </label>

      <label>
        after: 
        <input
          type="date"
          value={state.after || ''}
          onChange={e => onChange({ after: e.target.value })}
        />
      </label>
    </div>
  )
}

export default DateFilter;
