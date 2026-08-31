# React Table

A lightweight, extensible, and fully typed React table component built with **React** and **TypeScript**.

Unlike traditional data grid libraries, React Table focuses on providing a composable architecture that is easy to customize while remaining lightweight. It includes built-in support for sorting, filtering, grouping, pagination, nested column headers, and custom cell rendering.

> ⚠️ This project is currently under active development.

---

## Features

- ✅ TypeScript-first API
- ✅ Generic data model
- ✅ Nested (grouped) column headers
- ✅ Client-side sorting
- ✅ Column filtering
- ✅ Row grouping
- ✅ Pagination
- ✅ Custom cell rendering
- ✅ Custom row components
- ✅ React Context-based state management
- 🚧 Remote data source support
- 🚧 Virtual scrolling
- 🚧 Column resizing
- 🚧 Row selection

---

## Installation

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build the project:

```bash
npm run build
```

---

## Quick Start

```tsx
import Table, { Column } from "./Table";

interface User {
    id: number;
    name: string;
    age: number;
    city: string;
}

const columns: Column<User, keyof User>[] = [
    {
        label: "Name",
        key: "name",
        sortable: true,
    },
    {
        label: "Age",
        key: "age",
        sortable: true,
    },
    {
        label: "City",
        key: "city",
        groupable: true,
    },
];

<Table
    dataSource={{ data }}
    columns={columns}
    Context={AppContext}
/>;
```

---

# Column Definition

Each column is described by the `Column` interface.

```ts
interface Column<T, K extends keyof T> {
    label: string;

    key?: K;

    sortable?: boolean;

    groupable?: boolean;

    hidden?: boolean;

    width?: number;

    render?: (row: T) => React.ReactNode;

    children?: Column<T, K>[];
}
```

---

## Nested Columns

Columns can be grouped to create multi-level table headers.

```tsx
const columns = [
    {
        label: "Personal Information",
        children: [
            {
                label: "First Name",
                key: "firstName",
            },
            {
                label: "Last Name",
                key: "lastName",
            },
        ],
    },
];
```

---

## Sorting

Enable sorting by setting

```ts
sortable: true;
```

For custom sorting:

```ts
sortFn: (a, b, direction) => {
    // custom comparison
}
```

---

## Filtering

Columns can define their own filters.

```ts
filter: {
    type: "string";
}
```

Built-in filters include:

- String
- Number
- Date

Additional filter types can be added by creating custom filter components.

---

## Grouping

Enable grouping by setting

```ts
groupable: true;
```

The table groups rows using internal React Context without modifying the original dataset.

---

## Custom Cell Rendering

Use the `render` function to display custom content.

```tsx
{
    label: "Status",
    render: (row) => (
        <StatusBadge value={row.status} />
    )
}
```

---

## Custom Row Component

Replace the default row renderer.

```tsx
<Table
    RowComponent={CustomRow}
/>
```

This enables features such as

- Expandable rows
- Inline editing
- Drag & Drop
- Row highlighting
- Custom interactions

---

# Architecture

```
Table
├── Toolbar
├── Head
├── Body
│   └── RowList
│       └── Row
│           └── Cell
└── Foot
```

State management is separated into independent React Contexts.

- DataContext
- ColumnContext
- SortContext
- GroupContext

This architecture keeps components independent and minimizes prop drilling.

---

# Project Structure

```
src/
└── components/
    └── Table/
        ├── contexts/
        ├── filters/
        ├── Table.tsx
        ├── Head.tsx
        ├── Body.tsx
        ├── Row.tsx
        ├── Cell.tsx
        ├── Toolbar.tsx
        ├── Pagination.tsx
        └── Foot.tsx
```

---

## Development

Install dependencies

```bash
npm install
```

Run locally

```bash
npm run dev
```

Lint

```bash
npm run lint
```

Build

```bash
npm run build
```

---

## License

MIT License
