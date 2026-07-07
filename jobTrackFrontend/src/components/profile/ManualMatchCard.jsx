import { useState } from "react";

import {
  manualResumeMatch,
} from "../../services/resumeService";

const ManualMatchCard = () => {

  const [jobDescription, setJobDescription] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [result, setResult] =
    useState(null);

  const handleMatch = async () => {

    if (!jobDescription.trim()) return;

    try {

      setLoading(true);

      const response =
        await manualResumeMatch(
          jobDescription
        );

      setResult(response);

    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">

      <div className="mb-6">

        <h2 className="text-2xl font-bold text-slate-800">
          Resume Match
        </h2>

        <p className="text-slate-500 mt-1">
          Paste a job description to analyze resume compatibility
        </p>

      </div>

      <textarea
        rows={8}
        value={jobDescription}
        onChange={(e) =>
          setJobDescription(e.target.value)
        }
        placeholder="Paste job description here..."
        className="w-full border border-slate-300 rounded-2xl p-4 outline-none resize-none focus:ring-2 focus:ring-slate-200"
      />

      <button
        onClick={handleMatch}
        disabled={loading}
        className="mt-4 bg-slate-900 text-white px-6 py-3 rounded-xl hover:bg-slate-800 disabled:opacity-50"
      >
        {loading
          ? "Analyzing..."
          : "Analyze Match"}
      </button>

      {result && (

        <div className="mt-8 space-y-6">

          {/* MATCH SCORE */}

          <div className="bg-slate-100 rounded-2xl p-6">

            <p className="text-slate-500 mb-2">
              Match Percentage
            </p>

            <h2 className="text-5xl font-bold text-slate-800">
              {result.matchPercentage}%
            </h2>

          </div>

          {/* MATCHED */}

          <div>

            <h3 className="text-lg font-bold text-green-600 mb-3">
              Matched Skills
            </h3>

            <div className="flex flex-wrap gap-3">

              {result.matchedSkills.map(
                (skill, index) => (

                  <span
                    key={index}
                    className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium"
                  >
                    {skill}
                  </span>

                )
              )}

            </div>

          </div>

          {/* MISSING */}

          <div>

            <h3 className="text-lg font-bold text-red-600 mb-3">
              Missing Skills
            </h3>

            <div className="flex flex-wrap gap-3">

              {result.missingSkills.map(
                (skill, index) => (

                  <span
                    key={index}
                    className="bg-red-100 text-red-700 px-4 py-2 rounded-full text-sm font-medium"
                  >
                    {skill}
                  </span>

                )
              )}

            </div>

          </div>

        </div>

      )}

    </div>
  );
};

export default ManualMatchCard;