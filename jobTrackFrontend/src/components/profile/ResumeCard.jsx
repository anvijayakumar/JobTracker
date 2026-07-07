import { useRef, useState, useEffect } from "react";
import toast from "react-hot-toast";
import {
  uploadResume,
  deleteResume,
  getResume,
} from "../../services/resumeService";

const ResumeCard = ({ resume, setResume }) => {
  const fileInputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [resumeUrl, setResumeUrl] = useState("");

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    // PDF validation
    if (file.type !== "application/pdf") {
      toast.error("Only PDF files allowed");
      return;
    }
    try {
      setUploading(true);
      const response = await uploadResume(file);
      setResumeUrl(response.resumeUrl);
      setResume({ resumeUrl: response.resumeUrl });
      toast.success("Resume uploaded successfully");
    } catch (error) {
      console.error(error);
      toast.error("Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteResume = async () => {
    const confirmDelete = window.confirm("Delete uploaded resume?");
    if (!confirmDelete) return;
    try {
      await deleteResume();
      setResumeUrl("");
      setResume(null);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    const fetchResume = async () => {
      try {
        const response = await getResume();
        setResumeUrl(response.resumeUrl);
        setResume(response);
      } catch (error) {
        console.error(error);
      }
    };
    fetchResume();
  }, []);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Resume</h2>
          <p className="text-sm text-slate-500">Upload your latest resume</p>
        </div>
      </div>

      {!resumeUrl ? (
        <div className="border-2 border-dashed border-slate-300 rounded-2xl p-8 text-center">
          <p className="text-slate-500 mb-4">No resume uploaded</p>

          <button
            onClick={() => fileInputRef.current.click()}
            disabled={uploading}
            className="bg-slate-900 text-white px-5 py-3 rounded-xl hover:bg-slate-800 transition"
          >
            {uploading ? "Uploading..." : "Upload Resume"}
          </button>
        </div>
      ) : (
        <div className="border border-slate-200 rounded-2xl p-5 flex items-center justify-between">
          <div>
            <p className="font-medium text-slate-800">Resume Uploaded</p>

            <p className="text-sm text-slate-500">PDF Resume</p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={`http://localhost:8080${resumeUrl}`}
              target="_blank"
              rel="noreferrer"
              className="text-blue-600 hover:underline"
            >
              Open
            </a>

            <button
              onClick={() => fileInputRef.current.click()}
              className="bg-slate-900 text-white px-4 py-2 rounded-xl hover:bg-slate-800"
            >
              Replace
            </button>
            <button
              onClick={handleDeleteResume}
              className="bg-red-500 text-white px-4 py-2 rounded-xl hover:bg-red-600"
            >
              Delete
            </button>
          </div>
        </div>
      )}

      <input
        type="file"
        accept=".pdf"
        ref={fileInputRef}
        onChange={handleFileChange}
        hidden
      />
    </div>
  );
};

export default ResumeCard;
