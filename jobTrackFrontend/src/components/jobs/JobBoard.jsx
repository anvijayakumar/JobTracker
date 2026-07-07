import { useState, useEffect } from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import JobColumn from "./JobColumn";
import { JOB_STATUSES } from "../../utils/jobStatus";
import {
  getJobs,
  updateJobStatus,
  addInterviewRound,
  addRejectionDetails,
} from "../../services/jobService";
import JobBoardSkeleton from "./JobBoardSkeleton";
import toast from "react-hot-toast";
import AddJobModal from "./AddJobModal";
import InterviewModal from "./InterviewModal";
import RejectionModal from "./RejectionModal";
import JobDetailsModal from "./JobDetailsModal";

const JobBoard = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showWishlist, setShowWishlist] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showInterviewModal, setShowInterviewModal] = useState(false);
  const [showRejectionModal, setShowRejectionModal] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [pendingDestination, setPendingDestination] = useState(null);
  const [selectedDetailJob, setSelectedDetailJob] = useState(null);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        const data = await getJobs();
        setJobs(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load jobs");
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  const performStatusUpdate = async (jobId, newStatus) => {
    const previousJobs = [...jobs];
    const updatedJobs = jobs.map((job) => {
      if (job.id === jobId) {
        return {
          ...job,
          status: newStatus,
        };
      }
      return job;
    });
    setJobs(updatedJobs);
    try {
      await updateJobStatus(jobId, newStatus);
      toast.success(`Moved to ${newStatus}`);
    } catch (err) {
      console.error(err);
      setJobs(previousJobs);
      toast.error("Failed to update job");
    }
  };
  const handleInterviewSubmit = async (interviewData) => {
    try {
      const updatedJob = await addInterviewRound(selectedJob.id, interviewData);
      await performStatusUpdate(selectedJob.id, pendingDestination);
      setJobs((prev) =>
        prev.map((job) => {
          if (job.id === updatedJob.id) {
            return {
              ...updatedJob,
              status: "INTERVIEW",
            };
          }
          return job;
        }),
      );
      setShowInterviewModal(false);
      setSelectedJob(null);
      setPendingDestination(null);
      toast.success("Interview round added");
    } catch (error) {
      console.error(error);
      toast.error("Failed to add interview round");
    }
  };
  const handleRejectionSubmit = async (rejectionData) => {
    try {
      const updatedJob = await addRejectionDetails(
        selectedJob.id,
        rejectionData,
      );
      setJobs((prev) =>
        prev.map((job) => (job.id === updatedJob.id ? updatedJob : job)),
      );
      setShowRejectionModal(false);
      setSelectedJob(null);
      setPendingDestination(null);
      toast.success("Rejection details added");
    } catch (error) {
      console.error(error);
      toast.error("Failed to add rejection details");
    }
  };

  const handleDragEnd = async (result) => {
    const { destination, draggableId } = result;
    if (!destination) return;
    const newStatus = destination.droppableId;
    const draggedJob = jobs.find((job) => job.id === draggableId);
    if (!draggedJob) return;
    // INTERVIEW FLOW
    if (newStatus === "INTERVIEW" && draggedJob.status !== "INTERVIEW") {
      setSelectedJob(draggedJob);
      setPendingDestination(newStatus);
      setShowInterviewModal(true);
      return;
    }

    // REJECTION FLOW
    if (newStatus === "REJECTED") {
      setSelectedJob(draggedJob);
      setPendingDestination(newStatus);
      setShowRejectionModal(true);
      return;
    }

    // NORMAL STATUS UPDATE
    await performStatusUpdate(draggedJob.id, newStatus);
  };
  const handleJobCreated = (newJob) => {
    setJobs((prev) => [newJob, ...prev]);
  };

  const wishlistJobs = jobs.filter((job) => job.status === "WISHLIST");
  const pipelineStatuses = JOB_STATUSES.filter(
    (status) => status !== "WISHLIST",
  );

  if (loading) {
    return <JobBoardSkeleton />;
  }
  if (error) {
    return <div className="text-red-500">{error}</div>;
  }

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <div>
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-slate-900 text-white px-5 py-3 rounded-xl hover:bg-slate-800 transition"
          >
            + Add Job
          </button>

          {!showWishlist ? (
            <button
              onClick={() => setShowWishlist(true)}
              className="bg-slate-900 text-white px-4 py-2 rounded-xl hover:bg-slate-800 transition"
            >
              Show Wishlist ({wishlistJobs.length})
            </button>
          ) : (
            <button
              onClick={() => setShowWishlist(false)}
              className="bg-red-500 text-white px-4 py-2 rounded-xl hover:bg-red-600 transition"
            >
              Close Wishlist
            </button>
          )}
        </div>

        {showWishlist && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-slate-800">
                Wishlist Jobs
              </h2>

              <span className="bg-slate-200 text-slate-700 text-sm px-3 py-1 rounded-full">
                {wishlistJobs.length}
              </span>
            </div>

            <Droppable droppableId="WISHLIST" direction="horizontal">
              {(provided, snapshot) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className={`flex gap-4 overflow-x-auto pb-2 rounded-xl transition ${
                    snapshot.isDraggingOver ? "bg-slate-200" : ""
                  }`}
                >
                  {wishlistJobs.map((job, index) => (
                    <Draggable key={job.id} draggableId={job.id} index={index}>
                      {(provided) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          onClick={() => setSelectedDetailJob(job)}
                          className="bg-white rounded-xl p-4 shadow-sm border border-slate-200 min-w-[280px] hover:shadow-md transition cursor-pointer"
                        >
                          <h3 className="font-semibold text-slate-800">
                            {job.role}
                          </h3>
                          <p className="text-slate-500 text-sm mt-1">
                            {job.company}
                          </p>
                        </div>
                      )}
                    </Draggable>
                  ))}

                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </div>
        )}

        <div>
          <h2 className="text-xl font-bold text-slate-800 mb-4">
            Active Pipeline
          </h2>

          <div className="overflow-x-auto">
            <div className="flex gap-6 pb-4 min-h-[500px] w-max">
              {pipelineStatuses.map((status) => {
                const filteredJobs = jobs.filter(
                  (job) => job.status === status,
                );

                return (
                  <JobColumn key={status} status={status} jobs={filteredJobs} onJobClick={setSelectedDetailJob}/>
                );
              })}
            </div>
          </div>
        </div>
        <AddJobModal
          isOpen={showAddModal}
          onClose={() => setShowAddModal(false)}
          onJobCreated={handleJobCreated}
        />
        <InterviewModal
          isOpen={showInterviewModal}
          onClose={() => {
            setShowInterviewModal(false);
            setSelectedJob(null);
            setPendingDestination(null);
          }}
          onSubmit={handleInterviewSubmit}
        />
        <RejectionModal
          isOpen={showRejectionModal}
          onClose={() => {
            setShowRejectionModal(false);
            setSelectedJob(null);
            setPendingDestination(null);
          }}
          onSubmit={handleRejectionSubmit}
          interviewRounds={selectedJob?.interviews || []}
        />
        <JobDetailsModal
          isOpen={!!selectedDetailJob}
          onClose={() => setSelectedDetailJob(null)}
          job={selectedDetailJob}
          setJobs={setJobs}
        />
      </div>
    </DragDropContext>
  );
};

export default JobBoard;
