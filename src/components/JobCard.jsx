import { useNavigate } from "react-router-dom";

function JobCard({ job }) {
  const navigate = useNavigate();

  return (
    <div className="card">
      <h3>{job.title}</h3>
      <p>{job.company}</p>
      <p>{job.location}</p>
      <p>{job.salary}</p>

      <button onClick={() => navigate(`/job/${job.id}`)}>
        View Details
      </button>
    </div>
  );
}

export default JobCard;