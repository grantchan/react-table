import React, { useId } from "react";
import type { Column } from "../Column";
import { useDataContext } from "../contexts/DataContext";
import { usePaginationContext } from "../contexts/PaginationContext";
import NumberFilter from "../filters/NumberFilter";
import StringFilter from "../filters/StringFilter";
import DateFilter from "../filters/DateFilter";
import { useFilterContext } from "../contexts/FilterContext";

function FiltersButton<
  T extends {id: number},
  K extends keyof T
> ({
  columns
}: {
  columns: Column<T, K>[];
}) {

  const {setParams} = useDataContext();
  const {setCurrentPage} = usePaginationContext();
  const {filters, setFilters} = useFilterContext();
  
  function submitFilters() {
    setParams((prev) => {
      const newParams = new URLSearchParams(prev);

      // Clear existing filters
      columns.filter(column => column?.filter && column.dbColumn)
        .map(column => column.dbColumn)
        .forEach(dbColumn => {
          if (newParams.has(dbColumn + '_op')) newParams.delete(dbColumn + '_op');
          if (newParams.has(dbColumn + '_val')) newParams.delete(dbColumn + '_val');
          if (newParams.has(dbColumn + '_before')) newParams.delete(dbColumn + '_before');
          if (newParams.has(dbColumn + '_after')) newParams.delete(dbColumn + '_after');
        });

      if (newParams.has('offset')) newParams.delete('offset');

      (Object.entries(filters) as [K, FilterState][])
        .forEach(([key, state]) => {
          if (!state.enabled) return;

          // Number or string filter
          if (state.value !== undefined) {
            newParams.set(String(key) + '_op', state.operator || 'equals');
            newParams.set(String(key) + '_val', String(state.value));
          }

          // Date filter
          if (state.before) {
            newParams.set(String(key) + '_before', state.before);
          }
          if (state.after) {
            newParams.set(String(key) + '_after', state.after);
          }
        });

      return newParams;
    });

    document.getElementById("filters-popover")?.hidePopover();
    setCurrentPage(_ => {
      return 1;
    });
  }

  function updateFilter(key: string, patch: Partial<FilterState>) {
    setFilters(prev => ({
      ...prev,
      [key]: {
        ...prev[key],
        ...patch
      }
    }));
  }

  function criteria(column: Column<T, K>): React.ReactNode {
    const key = column?.dbColumn;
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

  const id = useId();
  const filterPopoverId = `${id}-filters-popover`;

  return <>
    <button
      className="filters-popover-btn"
      popoverTarget={filterPopoverId}
    >
      Filters
    </button>

    {/* Filters Dropdown Menu */}
    <div id={filterPopoverId} popover="auto" className="dropdown filters-dropdown">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submitFilters();
        }}
      >
        {
          columns
            .filter(column => column?.filter && column?.dbColumn)
            .map((column, i) => {
              const key = column.dbColumn!;
              const state = filters[key] || {};

              return (
                <React.Fragment key={i}>
                  <label className="dropdown-item">
                    <input
                      type="checkbox"
                      checked={!!state.enabled} // forcing whatever enabled is into a strict boolean (true or false)
                      onChange={e => 
                        updateFilter(key, {enabled: e.target.checked})
                      }
                    />
                    {column.label}
                  </label>

                  {state.enabled && criteria(column)}
                </React.Fragment>
              )
            })
        }
        <button type="submit">OK</button>
      </form>
    </div>
  </>
}

export default FiltersButton;