import type { JSX } from "react";
import { type Column } from "./Column";
import React from "react";

export interface Row<T> {
  readonly id: number;

  render(columns: Column<T>[]): JSX.Element;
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

export class AssignmentRow implements Row<AssignmentRow> {
  readonly assignment: Assignment;
  score: number;

  constructor(assignment: Assignment, score: number) {
    this.assignment = assignment;
    this.score = score;
  }

  get id(): number {
    return this.assignment.id;
  }

  render = (columns: Column<AssignmentRow & Assignment>[]): JSX.Element => {
    return (
      <tr key={this.assignment.id}>
        {
          columns.map((column, columnIndex) => {
            let value = '';
            if (column.key === 'score') {
              value = String(this.score);
            } else {
              value = column.key ? String(this.assignment[column.key as keyof Assignment]) : '';
            }

            return (column.colSpan && column.colSpan > 0) && (
              <td colSpan={column.colSpan} key={columnIndex}>{ value }</td>
            )
          })
        }
      </tr>
    );
  }
}

export class UserRow implements Row<UserRow> {
  readonly id: number;

  firstName: string;
  middleName: string;
  lastName: string;
  age: number;
  grade: number;
  email: string;

  assignmentColumns: Column<AssignmentRow & Assignment>[] = [
    {label: "ID", key: "id", sortable: false, groupable: false},
    {label: "Assignment Name", key: "name", sortable: false, groupable: false},
    {label: "Due Date", key: "due", sortable: false, groupable: false},
    {label: "Score", key: "score", sortable: false, groupable: false}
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

  render(columns: Column<UserRow>[]): JSX.Element {
    const columnMap :Map<string, Column<UserRow>> = new Map();
    columns
      .filter(column => column.hidden == false)
      .forEach(column => columnMap.set(column.key ?? '', column));

    this.assignmentColumns[0].colSpan = columnMap.get('id') ? 1 : 0;
    this.assignmentColumns[1].colSpan = columnMap.get('firstName') ? 1 : 0;

    if (columnMap.get('middleName') && columnMap.get('lastName')) {
      this.assignmentColumns[2].colSpan = 2;
    } else if (columnMap.get('middleName') || columnMap.get('lastName')) {
      this.assignmentColumns[2].colSpan = 1;
    } else {
      this.assignmentColumns[2].colSpan = 0;
    }
    
    this.assignmentColumns[3].colSpan = 0;
    if (columnMap.get('grade')) this.assignmentColumns[3].colSpan++;
    if (columnMap.get('age')) this.assignmentColumns[3].colSpan++;
    if (columnMap.get('email')) this.assignmentColumns[3].colSpan++;    

    return (
      <React.Fragment key={this.id}>
        {
          <tr className="user-row">
            {
              columns.map((column, columnIndex) => (
                column.hidden !== true && (
                  <td key={columnIndex}>{String(this[column.key as keyof this])}</td>
                )
              ))
            }
          </tr>
        }
        {
          <tr className="assignment-header">
            {
              this.assignmentColumns[0].colSpan &&
                (<td colSpan={this.assignmentColumns[0].colSpan}>ID</td>)
            }
            {
              this.assignmentColumns[1].colSpan &&
                (<td colSpan={this.assignmentColumns[1].colSpan}>Assignment Name</td>)
            }
            {
              this.assignmentColumns[2].colSpan && 
                (<td colSpan={this.assignmentColumns[2].colSpan}>Due Date</td>)
            }
            {
              this.assignmentColumns[3].colSpan && 
                (<td colSpan={this.assignmentColumns[3].colSpan}>Score</td>)
            }
          </tr>
        }
        {
          this.assignments?.map(asm => asm.render(this.assignmentColumns))
        }
      </React.Fragment>
    );
  }
}