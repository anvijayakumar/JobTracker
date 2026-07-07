import { useEffect, useState } from "react";

import { getJobs } from "../../services/jobService";

import { matchResumeWithJob } from "../../services/resumeService";

const SavedJobMatches = ({ resume }) => {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchMatches = async () => {
      try {
        const jobs = await getJobs();
        const results = await Promise.all(
          jobs.map(async (job) => {
            try {
              const matchResult = await matchResumeWithJob(job.id);
              return {
                id: job.id,
                company: job.company,
                role: job.role,
                matchPercentage: matchResult.matchPercentage,
              };
            } catch {
              return {
                id: job.id,
                company: job.company,
                role: job.role,
                matchPercentage: 0,
              };
            }
          }),
        );
        const sorted = results.sort(
          (a, b) => b.matchPercentage - a.matchPercentage,
        );
        setMatches(sorted);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchMatches();
  }, [resume]);

  if (loading) {
    return (
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">
          Saved Job Matches
        </h2>
        <p className="text-slate-500">Loading matches...</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800">Saved Job Matches</h2>

        <p className="text-slate-500 mt-1">
          Resume compatibility with saved jobs
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-200 text-left">
              <th className="py-3">#</th>
              <th className="py-3">Company</th>
              <th className="py-3">Role</th>
              <th className="py-3">Match</th>
            </tr>
          </thead>
          <tbody>
            {matches.map((match, index) => (
              <tr key={match.id} className="border-b border-slate-100">
                <td className="py-4">{index + 1}</td>
                <td className="py-4 font-medium text-slate-800">
                  {match.company}
                </td>
                <td className="py-4 text-slate-600">{match.role}</td>
                <td className="py-4">
                  <span className="bg-slate-100 px-4 py-2 rounded-full font-semibold">
                    {match.matchPercentage}%
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SavedJobMatches;
