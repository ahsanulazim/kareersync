import moment from "moment";

const ResumeTable = () => {
  return (
    <div className="overflow-x-auto rounded-box border border-base-content/5 bg-dark-200">
      <table className="table">
        {/* head */}
        <thead>
          <tr>
            <th>Resumes</th>
            <th>Company</th>
            <th>Status</th>
            <th>Deadline</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {/* row 1 */}
          <tr>
            <td>Web Developer</td>
            <td>Nexoro Solution</td>
            <td>
              <div className="badge badge-success">Sent</div>
            </td>
            <td>{moment(new Date()).add(7, "days").fromNow()}</td>
            <td>{moment(new Date()).fromNow()}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default ResumeTable;
