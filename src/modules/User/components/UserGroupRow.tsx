import { useGroupContext } from "../../../components/Table/contexts/GroupContext";
import { useTableContext } from "../contexts/UserTableContext";
import type { User } from "../types/User";

function UserGroupRow({
  value,
  data
}: {
  value: string;
  data: User[];
}) {
  const {selected: selectedIds, toggleSelect} = useTableContext();

  const allSelected = data.map(row => row.id).every(id => selectedIds.has(id));
  const partiallySelected = data.map(row => row.id).some(id => selectedIds.has(id)) && !allSelected;

  function toggleRows(rows: User[]) {
    const allSelected = rows.map(row => row.id).every(id => selectedIds.has(id));

    if (allSelected) {
      rows.forEach(row => toggleSelect(row.id))
    } else {
      rows.forEach(row => {
        if (!selectedIds.has(row.id)) {
          toggleSelect(row.id);
        }
      })
    }
  }

  const {groupBy} = useGroupContext();

  return (
    <tr className='group-row'>
      <td colSpan={999}>
        <label>
          <input type="checkbox"
            checked={data.map(row => row.id).every(id => selectedIds.has(id))}
            ref={el => {
              if (el) {
                el.indeterminate = partiallySelected;
              }
            }}
            onChange={() => toggleRows(data)}
          />
          {groupBy?.label}: {value}
        </label>
      </td>
    </tr>
  );
}

export default UserGroupRow;
