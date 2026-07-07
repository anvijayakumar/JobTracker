import ResumeCard from "../../components/profile/ResumeCard";

const ProfilePage = () => {

  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-3xl font-bold text-slate-800">
          Profile
        </h1>

        <p className="text-slate-500 mt-1">
          Manage your resume and profile
        </p>
      </div>

      <ResumeCard />

    </div>
  );
};

export default ProfilePage;