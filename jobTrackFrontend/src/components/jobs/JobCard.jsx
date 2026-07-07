// import React from 'react'

// const JobCard = ({ job, provided }) => {

//   return (
//     <div
//       ref={provided.innerRef}
//       {...provided.draggableProps}
//       {...provided.dragHandleProps}
//       className="bg-white rounded-xl p-4 shadow-sm border border-slate-200 mb-3 cursor-grab active:cursor-grabbing"
//     >

//       <h3 className="font-semibold text-slate-800">
//         {job.role}
//       </h3>

//       <p className="text-slate-500 text-sm mt-1">
//         {job.company}
//       </p>

//     </div>
//   )
// }

// export default JobCard
const JobCard = ({ job, provided }) => {

  return (
    <div
      ref={provided.innerRef}
      {...provided.draggableProps}
      {...provided.dragHandleProps}
      className="bg-white rounded-xl p-4 shadow-sm border border-slate-200 mb-3 cursor-grab active:cursor-grabbing hover:shadow-md transition min-w-[280px]"
    >

      <h3 className="font-semibold text-slate-800">
        {job.role}
      </h3>

      <p className="text-slate-500 text-sm mt-1">
        {job.company}
      </p>

    </div>
  )
}

export default JobCard