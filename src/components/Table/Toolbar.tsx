import { useState } from "react";
import type { Column } from "./Column";
import { useColumnContext } from "./contexts/ColumnContext";
import { useGroupContext } from "./contexts/GroupContext";

import "./Toolbar.css";
import React from "react";
import NumberFilter from "./filters/NumberFilter";
import StringFilter from "./filters/StringFilter";
import DateFilter from "./filters/DateFilter";

function Toolbar<
  T extends { id: number },
  K extends keyof T
>() {
  const { columns, setColumns } = useColumnContext();

  function toggleColumn(column: Column<T, K>) {

    function toggle(cols: Column<T, K>[]): Column<T, K>[] {
      return cols.map(col => {
        if (col.key === column.key) {
          return { ...col, hidden: !col.hidden };
        }

        // If it has children, recurse
        if (col.children) {
          return {
            ...col,
            children: toggle(col.children),
          };
        }

        return col;
      });
    }

    setColumns(prev => toggle(prev));
  }

  const dataColumns: Column<T, K>[] = [];

  function dfs(columns: Column<T, K>[]) {
    columns
      .filter(column => !column.render)
      .forEach(column => {
        if (column.children && column.children.length > 0) {
          dfs(column.children);
        } else {
          dataColumns.push(column);
        }
      })
  }
  dfs(columns);

  const { groupBy, setGroupBy } = useGroupContext();

  function criteria(column: Column<T, K>): React.ReactNode {
    const key = column.key;
    if (!key) return null;

    const state = filters[key];

    switch (column.filter?.type) {
      case 'number':
        return <NumberFilter state={state} onChange={(patch) => updateFilter(key, patch)} />

      case 'string':
        return <StringFilter state={state} onChange={(patch) => updateFilter(key, patch)} />

      case 'date':
        return <DateFilter state={state} onChange={(patch) => updateFilter(key, patch)} />
    }

    return null;
  }

  const [filters, setFilters] = useState<Record<K, FilterState>>({} as Record<K, FilterState>);

  function updateFilter(key: K, patch: Partial<FilterState>) {
    setFilters(prev => ({
      ...prev,
      [key]: {
        ...prev[key],
        ...patch
      }
    }));
  }

  return (
    <caption>
      <div className="toolbar">
        <div className="left">
          <button>
            New Item
          </button>
        </div>

        <div className="right">
          <button
            className="filters-popover-btn"
            popoverTarget="filters-popover"
          >
            Filters
          </button>

          <button
            className="columns-popover-btn"
            popoverTarget="columns-popover"
          >
            Columns
          </button>
        </div>

        {/* Filters Dropdown Menu */}
        <div id="filters-popover" popover="auto" className="dropdown filters-dropdown">
          {
            dataColumns
              .filter(column => column && column.filter)
              .map((column, i) => {
                const state = filters[column.key!] || {};

                return (
                  <React.Fragment key={i}>
                    <label className="dropdown-item">
                      <input
                        type="checkbox"
                        checked={!!state.enabled} // forcing whatever enabled is into a strict boolean (true or false)
                        onChange={e => 
                          updateFilter(column.key!, {enabled: e.target.checked})
                        }
                      />
                      {column.label}
                    </label>

                    {state.enabled && criteria(column)}
                  </React.Fragment>
                )
              })
          }
          <button>OK</button>
        </div>


        {/* Columns Dropdown Menu */}
        <div id="columns-popover" popover="auto" className="dropdown columns-dropdown">
          {dataColumns.map(
            (column, i) =>
              column.key && (
                <label key={i} className="dropdown-item">
                  <input
                    type="checkbox"
                    checked={column.hidden !== true}
                    onChange={() => toggleColumn(column)}
                  />
                  {column.label}
                </label>
              )
          )}

          {dataColumns
            .filter(col => col.groupable)
            .length > 0
            && (
              <button
                className="dropdown-item groups-popover-btn"
                popoverTarget="groups-popover"
              >
                Group by →
              </button>
            )
          }
        </div>

        {/* Group popover */}
        <div id="groups-popover" popover="auto" className="dropdown groups-dropdown">
          {dataColumns
            .filter(col => col.groupable)
            .map((column, i) => (
              <label key={i} className="dropdown-item">
                <input
                  type="checkbox"
                  checked={groupBy === column}
                  onChange={() => setGroupBy((groupBy === column) ? undefined : column)}
                />
                {column.label}
              </label>
            ))}
        </div>
      </div>
    </caption>
  )
}

export default Toolbar;