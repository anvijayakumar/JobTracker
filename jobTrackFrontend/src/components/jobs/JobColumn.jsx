import { Droppable, Draggable } from "@hello-pangea/dnd";
import JobCard from "./JobCard";

const JobColumn = ({ status, jobs, onJobClick }) => {
  return (
    <div className="bg-slate-100 rounded-2xl p-4 w-80 flex-shrink-0">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-bold text-slate-800">{status}</h2>

        <span className="bg-slate-200 text-slate-700 text-sm px-2 py-1 rounded-full">
          {jobs.length}
        </span>
      </div>

      <Droppable droppableId={status}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`min-h-[500px] rounded-xl transition ${
              snapshot.isDraggingOver ? "bg-slate-200" : ""
            }`}
          >
            {jobs.length === 0 && (
              <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 text-center text-slate-400">
                No jobs
              </div>
            )}

            {jobs.map((job, index) => (
              <Draggable
                key={job.id}
                draggableId={job.id}
                index={index}
              >
                {(provided) => (
                  <div
                    onClick={() => onJobClick(job)}
                    className="cursor-pointer"
                  >
                    <JobCard
                      job={job}
                      provided={provided}
                    />
                  </div>
                )}
              </Draggable>
            ))}

            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
};

export default JobColumn;