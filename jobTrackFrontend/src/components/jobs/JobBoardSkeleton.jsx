const JobBoardSkeleton = () => {
  return (
    <div className="flex gap-6 overflow-hidden">
      {[1, 2, 3, 4].map((column) => (
        <div
          key={column}
          className="bg-slate-100 rounded-2xl p-4 w-80 shrink-0 animate-pulse"
        >
          <div className="h-6 bg-slate-200 rounded w-32 mb-6"></div>
          {[1, 2, 3].map((card) => (
            <div key={card} className="bg-white rounded-xl p-4 mb-4">
              <div className="h-5 bg-slate-200 rounded w-40 mb-3"></div>
              <div className="h-4 bg-slate-100 rounded w-24"></div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default JobBoardSkeleton;
