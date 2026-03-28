import type { JSX } from "react";
import { type Column } from "./Column";
import React from "react";

export interface Row {
  readonly id: number;
  
  render(columns: Column[], folded: boolean): JSX.Element;
}


export class Assignment {
  readonly id: number;

  name: string;
  due: string;

  constructor(id: number, name: string, due: string) {
    this.id = id;
    this.name = name;
    this.due = due;
  }
}

export class AssignmentRow implements Row {
  readonly assignment: Assignment;
  score: number;

  constructor(assignment: Assignment, score: number) {
    this.assignment = assignment;
    this.score = score;
  }

  get id(): number {
    return this.assignment.id;
  }

  render = (columns: Column[], _folded: boolean): JSX.Element => {
    return (
      <tr key={this.assignment.id}>
        {
          columns
            .filter(column => column.colSpan && column.colSpan > 0)
            .map((column, columnIndex) => 
              column.render(columnIndex, this)
          )
        }
      </tr>
    );
  }
}

export class UserRow implements Row {
  readonly id: number;

  firstName: string;
  middleName: string;
  lastName: string;
  age: number;
  grade: number;
  email: string;

  assignmentColumns: Column[] = [
    {label: '', sortable: false, groupable: false,
      render: (id, _row) => <td key={id}></td>
    },
    {label: '', sortable: false, groupable: false,
      render: (id, _row) => <td key={id}></td>
    },
    {label: "ID", sortable: false, groupable: false,
      render(id, row) {
        return row instanceof AssignmentRow
          ? <td className="text-align-center" key={id} colSpan={this.colSpan}>{row.id}</td>
          : <td key={id} colSpan={this.colSpan}></td>
      }
    },
    {label: "Assignment Name", sortable: false, groupable: false,
      render(id, row) {
        return row instanceof AssignmentRow
          ? <td key={id} colSpan={this.colSpan}>{row.assignment.name}</td>
          : <td key={id} colSpan={this.colSpan}></td>
      }
    },
    {label: "Due Date", sortable: false, groupable: false,
      render(id, row) {
        return row instanceof AssignmentRow
          ? <td key={id} colSpan={this.colSpan}>{row.assignment.due}</td>
          : <td key={id} colSpan={this.colSpan}></td>
      }
    },
    {label: "Score", sortable: false, groupable: false,
      render(id, row) {
        return row instanceof AssignmentRow
          ? <td className="text-align-center" key={id} colSpan={this.colSpan}>{row.score}</td>
          : <td key={id} colSpan={this.colSpan}></td>
      }
    }
  ];
  assignments?: AssignmentRow[];

  constructor(id: number,
              firstName: string,
              middleName: string,
              lastName: string,
              age: number,
              grade: number,
              email: string,
              assignments?: AssignmentRow[]) {
    this.id = id;
    this.firstName = firstName;
    this.middleName = middleName;
    this.lastName = lastName;
    this.age = age;
    this.grade = grade;
    this.email = email;
    this.assignments = assignments;
  }

  render(columns: Column[], folded: boolean): JSX.Element {
    const columnMap :Map<string, Column> = new Map();
    columns
      .filter(column => column.hidden == false)
      .forEach(column => columnMap.set(column.key ?? '', column));

    this.assignmentColumns[0].colSpan = columnMap.get('selector') ? 1 : 0;
    this.assignmentColumns[1].colSpan = columnMap.get('toggle') ? 1 : 0;
    this.assignmentColumns[2].colSpan = columnMap.get('id') ? 1 : 0;
    this.assignmentColumns[3].colSpan = columnMap.get('firstName') ? 1 : 0;

    if (columnMap.get('middleName') && columnMap.get('lastName')) {
      this.assignmentColumns[4].colSpan = 2;
    } else if (columnMap.get('middleName') || columnMap.get('lastName')) {
      this.assignmentColumns[4].colSpan = 1;
    } else {
      this.assignmentColumns[4].colSpan = 0;
    }
    
    this.assignmentColumns[5].colSpan = 0;
    if (columnMap.get('grade')) this.assignmentColumns[5].colSpan++;
    if (columnMap.get('age')) this.assignmentColumns[5].colSpan++;
    if (columnMap.get('email')) this.assignmentColumns[5].colSpan++;    

    return (
      <React.Fragment key={this.id}>
        <tr className="user-row">
          {
            columns.map((column, columnIndex) => 
              column.hidden !== true && column.render(columnIndex, this)
            )
          }
        </tr>
        {
          (!folded) && (
            <tr className="assignment-header">
              {
                this.assignmentColumns
                  .filter(column => column.colSpan && column.colSpan > 0)
                  .map((column, columnIndex) => 
                    <td key={columnIndex} colSpan={column.colSpan}>{column.label}</td>
                )
              }
            </tr>
          )
        }
        {
          (!folded) && this.assignments?.map(asm => asm.render(this.assignmentColumns, false))
        }
      </React.Fragment>
    );
  }
}