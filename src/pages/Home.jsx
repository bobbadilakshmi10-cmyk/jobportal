import { useEffect, useState } from "react";
import JobCard from "../components/JobCard";
import jobsData from "../data/jobs";

function Home() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    setJobs(jobsData);
  }, []);

  const filteredJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Available Jobs</h1>

      <input
        type="text"
        placeholder="Search Jobs"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="jobs-grid">
        {filteredJobs.length > 0 ? (
          filteredJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))
        ) : (
          <h3>No Jobs Found</h3>
        )}
      </div>
    </div>
  );
}

export default Home;