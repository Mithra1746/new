function AssignmentList({
  assignments,
  updateStatus
}) {
  return (
    <table>

      <thead>
        <tr>
          <th>Title</th>
          <th>Subject</th>
          <th>Due Date</th>
          <th>Status</th>
        </tr>
      </thead>

      <tbody>
        {assignments.map((item) => (
          <tr key={item.id}>
            <td>{item.title}</td>
            <td>{item.subject}</td>
            <td>{item.dueDate}</td>

            <td>
              <select
                value={item.status}
                onChange={(e) =>
                  updateStatus(
                    item.id,
                    e.target.value
                  )
                }
              >
                <option>Pending</option>
                <option>Submitted</option>
                <option>Late</option>
              </select>
            </td>
          </tr>
        ))}
      </tbody>

    </table>
  );
}

export default AssignmentList;