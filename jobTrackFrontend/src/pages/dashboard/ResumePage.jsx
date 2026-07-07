import { useState, useEffect } from "react";

import DashboardLayout from "../../layouts/DashboardLayout";

import ResumeCard from "../../components/profile/ResumeCard";
import ManualMatchCard from "../../components/profile/ManualMatchCard";
import SavedJobMatches from "../../components/profile/SavedJobMatches";

import { getResume } from "../../services/resumeService";

const ResumePage = () => {
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResume = async () => {
      try {
        const data = await getResume();

        setResume(data);
      } catch {
        setResume(null);
      } finally {
        setLoading(false);
      }
    };

    fetchResume();
  }, []);

  if (loading) {
    return null;
  }

  return (
    <DashboardLayout>
      <div className="p-8 space-y-8">
        <div>
          <h1 className="text-4xl font-bold text-slate-800 mb-2">Resume</h1>
          <p className="text-slate-500">Upload and manage your latest resume</p>
        </div>

        <ResumeCard resume={resume} setResume={setResume} />

        {resume?.resumeUrl ? (
          <>
            <ManualMatchCard />
            <SavedJobMatches resume={resume} />
          </>
        ) : (
          <div className="bg-white rounded-2xl p-10 shadow-sm border border-slate-200 text-center">
            <h2 className="text-2xl font-bold text-slate-800 mb-3">
              Resume Analysis Locked
            </h2>

            <p className="text-slate-500 max-w-2xl mx-auto leading-relaxed">
              Upload your resume to unlock ATS match analysis, job compatibility
              scoring, missing skill detection, and saved job ranking insights.
            </p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default ResumePage;
