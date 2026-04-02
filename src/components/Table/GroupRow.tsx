
function GroupRow({groupLabel, groupValue, rowIds, selectedIds, setSelectedIds}: {
  groupLabel: string;
  groupValue: string;
  rowIds: number[];
  selectedIds: Set<number>;
  setSelectedIds: React.Dispatch<React.SetStateAction<Set<number>>>;
}) {
  const allSelected = rowIds.every(id => selectedIds.has(id));
  const partiallySelected = rowIds.some(id => selectedIds.has(id)) && !allSelected;

  function toggleRows(rowIds: number[]) {
    setSelectedIds(prev => {
      const newSet = new Set(prev);
      const allSelected = rowIds.every(id => prev.has(id));

      rowIds.forEach(id => {
        if (allSelected) {
          newSet.delete(id);
        } else {
          newSet.add(id);
        }        
      });
      return newSet;
    })
  }

  return (
    <tr className='group-row'>
      <td colSpan={999}>
        <label>
          <input type="checkbox"
            checked={rowIds.every(id => selectedIds.has(id))}
            ref={el => {
              if (el) {
                el.indeterminate = partiallySelected;
              }
            }}
            onChange={() => toggleRows(rowIds)}
          />
          {groupLabel}: {groupValue}
        </label>
      </td>
    </tr>
  );
}

export default GroupRow;
