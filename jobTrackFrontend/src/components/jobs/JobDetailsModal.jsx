import Modal from "../Modal";
import { useState } from "react";
import InterviewModal from "./InterviewModal";
import EditInterviewModal from "./EditInterviewModal";
import EditJobModal from "./EditJobModal";
import {
  updateInterviewRound,
  addInterviewRound,
  updateJob,
  updateRejection,
  deleteJob,
} from "../../services/jobService";
import EditRejectionModal from "./EditRejectionModal";

const JobDetailsModal = ({ isOpen, onClose, job, setJobs }) => {
  const [showAddRoundModal, setShowAddRoundModal] = useState(false);
  const [showEditRoundModal, setShowEditRoundModal] = useState(false);
  const [selectedInterview, setSelectedInterview] = useState(null);
  const [updating, setUpdating] = useState(false);
  const [showEditJobModal, setShowEditJobModal] = useState(false);
  const [showEditRejection, setShowEditRejection] = useState(false);

  const handleUpdateInterview = async (data) => {
    try {
      setUpdating(true);
      await updateInterviewRound(job.id, selectedInterview.id, data);
      selectedInterview.feedback = data.feedback;
      selectedInterview.result = data.result;
      setShowEditRoundModal(false);
    } catch (error) {
      console.error(error);
    } finally {
      setUpdating(false);
    }
  };
  const handleAddRound = async (data) => {
    try {
      const updatedJob = await addInterviewRound(job.id, data);
      job.interviews = updatedJob.interviews;
      setShowAddRoundModal(false);
    } catch (error) {
      console.error(error);
    }
  };
  const handleJobUpdate = async (data) => {
    try {
      const updatedJob = await updateJob(job.id, data);
      Object.assign(job, updatedJob);
      setShowEditJobModal(false);
    } catch (error) {
      console.error(error);
    }
  };
  const handleRejectionUpdate = async (data) => {
    try {
      const updatedJob = await updateRejection(job.id, data);
      job.rejection = updatedJob.rejection;
      setShowEditRejection(false);
    } catch (error) {
      console.error(error);
    }
  };
  const handleDeleteJob = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this job?",
    );
    if (!confirmDelete) return;
    try {
      await deleteJob(job.id);
      setJobs((prev) => prev.filter((item) => item.id !== job.id));
      onClose();
    } catch (error) {
      console.error(error);
    }
  };

  if (!job) return null;

  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose} title={job.role}>
        <div className="space-y-6">
          {/* BASIC INFO */}
          <div className="space-y-3">
            <div>
              <p className="text-sm text-slate-500">Company</p>
              <h3 className="font-semibold text-lg">{job.company}</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-slate-500">Status</p>
                <p className="font-medium">{job.status}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Priority</p>
                <p className="font-medium">{job.priority}</p>
              </div>
            </div>

            <button
              onClick={() => setShowEditJobModal(true)}
              className="bg-slate-900 text-white px-4 py-2 rounded-xl hover:bg-slate-800"
            >
              Edit Job
            </button>

            {job.appliedDate && (
              <div>
                <p className="text-sm text-slate-500">Applied Date</p>
                <p className="font-medium">{job.appliedDate}</p>
              </div>
            )}
            {job.notes && (
              <div>
                <p className="text-sm text-slate-500">Notes</p>
                <p className="font-medium">{job.notes}</p>
              </div>
            )}
            {job.description && (
              <div className="mt-6">
                <h3 className="font-semibold text-slate-800 mb-2">
                  Job Description
                </h3>
                <div className="bg-slate-50 rounded-xl p-4 text-slate-600 whitespace-pre-wrap max-h-60 overflow-y-auto">
                  {job.description}
                </div>
              </div>
            )}
            {job.jobLink && (
              <a
                href={job.jobLink}
                target="_blank"
                rel="noreferrer"
                className="inline-block text-blue-600 hover:underline"
              >
                Open Job Link
              </a>
            )}
          </div>

          {/* INTERVIEW TIMELINE */}
          {job.interviews?.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold">Interview Timeline</h3>

                <button
                  onClick={() => setShowAddRoundModal(true)}
                  className="bg-slate-900 text-white px-4 py-2 rounded-xl text-sm hover:bg-slate-800"
                >
                  + Add Round
                </button>
              </div>
              <div className="space-y-4">
                {job.interviews.map((round) => (
                  <div
                    key={round.id}
                    className="border border-slate-200 rounded-xl p-4"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold">{round.roundName}</h4>
                      <span
                        className={`
                      px-3 py-1 rounded-full text-xs font-semibold
                      ${
                        round.result === "PASS"
                          ? "bg-green-100 text-green-700"
                          : round.result === "FAIL"
                            ? "bg-red-100 text-red-700"
                            : "bg-yellow-100 text-yellow-700"
                      }
                    `}
                      >
                        {round.result}
                      </span>
                    </div>
                    <p className="text-sm text-slate-500 mb-2">{round.date}</p>
                    {round.feedback && (
                      <p className="text-sm">{round.feedback}</p>
                    )}
                    <button
                      onClick={() => {
                        setSelectedInterview(round);
                        setShowEditRoundModal(true);
                      }}
                      className="text-sm text-blue-600 hover:underline mt-3"
                    >
                      Edit Round
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* REJECTION */}
          {job.rejection && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-red-600">
                  Rejection Insight
                </h3>
                <button
                  onClick={() => setShowEditRejection(true)}
                  className="text-sm text-red-600 hover:underline"
                >
                  Edit Insight
                </button>
              </div>
              <div className="border border-red-200 bg-red-50 rounded-xl p-4 space-y-3">
                <div>
                  <p className="text-sm text-slate-500">Rejected Round</p>
                  <p className="font-medium">{job.rejection.rejectedRound}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Reason</p>
                  <p className="font-medium">{job.rejection.reason}</p>
                </div>
                {job.rejection.notes && (
                  <div>
                    <p className="text-sm text-slate-500">Notes</p>
                    <p className="font-medium">{job.rejection.notes}</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
        <button
          onClick={handleDeleteJob}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl"
        >
          Delete Job
        </button>
      </Modal>
      <InterviewModal
        isOpen={showAddRoundModal}
        onClose={() => setShowAddRoundModal(false)}
        onSubmit={handleAddRound}
      />
      <EditInterviewModal
        isOpen={showEditRoundModal}
        onClose={() => setShowEditRoundModal(false)}
        interview={selectedInterview}
        onSubmit={handleUpdateInterview}
        loading={updating}
      />
      <EditJobModal
        isOpen={showEditJobModal}
        onClose={() => setShowEditJobModal(false)}
        onSubmit={handleJobUpdate}
        job={job}
      />
      <EditRejectionModal
        isOpen={showEditRejection}
        onClose={() => setShowEditRejection(false)}
        rejection={job.rejection}
        onSubmit={handleRejectionUpdate}
      />
    </>
  );
};

export default JobDetailsModal;
