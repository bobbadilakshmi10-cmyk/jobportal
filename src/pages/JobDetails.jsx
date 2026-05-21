import { useParams, useNavigate } from "react-router-dom";
import jobs from "../data/jobs";

function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const job = jobs.find((item) => item.id === Number(id));

  if (!job) {
    return <h2>Job Not Found</h2>;
  }

  return (
    <div className="details">
      <h1>{job.title}</h1>
      <h3>{job.company}</h3>
      <p>{job.location}</p>
      <p>{job.salary}</p>
      <p>{job.description}</p>

      <button onClick={() => navigate(`/apply/${job.id}`)}>
        Apply Now
      </button>
    </div>
  );
}

export default JobDetails;