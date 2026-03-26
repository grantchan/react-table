import type { JSX } from "react";
import type { Column } from "./Column";
import type { Row } from "./Row";

export class GroupRow implements Row {
  readonly id: number;

  groupBy: string;
  groupValue: string;
  rowIds: number[];
  selectedIds: Set<number>;
  toggleRows: (rowIds: number[]) => void;

  constructor(
      id: number,
      groupBy: string,
      groupValue: string = '',
      rowIds: number[],
      selectedIds: Set<number>,
      toggleRows: (rowIds: number[]) => void
  ) {
    this.id = id;
    this.groupBy = groupBy;
    this.groupValue = groupValue;
    this.rowIds = rowIds;
    this.selectedIds = selectedIds;
    this.toggleRows = toggleRows;
  }

  render(columns: Column[]): JSX.Element {
    const allSelected = this.rowIds.every(id => this.selectedIds.has(id));
    const partiallySelected = this.rowIds.some(id => this.selectedIds.has(id)) && !allSelected;

    return (
      <tr className='group-row'>
        <td>
          <div className='flex-center'>
            <input type="checkbox"
              checked={this.rowIds.every(id => this.selectedIds.has(id))}
              ref={el => {
                if (el) {
                  el.indeterminate = partiallySelected;
                }
              }}
              onChange={() => this.toggleRows(this.rowIds)}
            />
          </div>
        </td>
        <td colSpan={columns.length}>
          {this.groupBy}: {this.groupValue}
        </td>
      </tr>
    );
  }
}
