
function GroupRow({groupLabel, groupValue, rowIds, selectedIds, toggleRows}: {
  groupLabel: string;
  groupValue: string;
  rowIds: number[];
  selectedIds: Set<number>;
  toggleRows: (rowIds: number[]) => void
}) {
  const allSelected = rowIds.every(id => selectedIds.has(id));
  const partiallySelected = rowIds.some(id => selectedIds.has(id)) && !allSelected;

  return (
    <tr className='group-row'>
      <td>
        <div className='flex-center'>
          <input type="checkbox"
            checked={rowIds.every(id => selectedIds.has(id))}
            ref={el => {
              if (el) {
                el.indeterminate = partiallySelected;
              }
            }}
            onChange={() => toggleRows(rowIds)}
          />
        </div>
      </td>
      <td colSpan={999}>
        {groupLabel}: {groupValue}
      </td>
    </tr>
  );
}

export default GroupRow;
