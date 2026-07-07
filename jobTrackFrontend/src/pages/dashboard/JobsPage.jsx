import DashboardLayout from '../../layouts/DashboardLayout'

import JobBoard from '../../components/jobs/JobBoard'

const JobsPage = () => {

  return (
    <DashboardLayout>

      <div className="h-full flex flex-col">

        <div className="mb-6">

          <h1 className="text-3xl font-bold text-slate-800">
            Job Pipeline
          </h1>

          <p className="text-slate-500 mt-2">
            Track your applications across every stage
          </p>

        </div>

        <div className="flex-1 overflow-hidden">
          <JobBoard />
        </div>

      </div>

    </DashboardLayout>
  )
}

export default JobsPage