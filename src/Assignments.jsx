import { useState, useEffect } from "react";
import AssignmentForm from "./AssignmentForm";
import AssignmentList from "./AssignmentList";

function Assignments() {

  const [assignments, setAssignments] =
    useState([]);

  const [filter, setFilter] =
    useState("All");

  useEffect(() => {
    const data =
      JSON.parse(
        localStorage.getItem("assignments")
      ) || [];

    setAssignments(data);
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "assignments",
      JSON.stringify(assignments)
    );
  }, [assignments]);

  const addAssignment = (assignment) => {
    setAssignments([
      ...assignments,
      assignment
    ]);
  };

  const updateStatus = (id, status) => {
    setAssignments(
      assignments.map((item) =>
        item.id === id
          ? { ...item, status }
          : item
      )
    );
  };

  const filteredAssignments =
    filter === "All"
      ? assignments
      : assignments.filter(
          (item) =>
            item.subject === filter
        );

  const subjects = [
    ...new Set(
      assignments.map(
        (item) => item.subject
      )
    )
  ];

  return (
    <div>

      <h1>Assignments</h1>

      <AssignmentForm
        addAssignment={addAssignment}
      />

      <br />

      <select
        value={filter}
        onChange={(e) =>
          setFilter(e.target.value)
        }
      >
        <option>All</option>

        {subjects.map((sub) => (
          <option key={sub}>
            {sub}
          </option>
        ))}
      </select>

      <br />
      <br />

      <AssignmentList
        assignments={filteredAssignments}
        updateStatus={updateStatus}
      />

    </div>
  );
}

export default Assignments;