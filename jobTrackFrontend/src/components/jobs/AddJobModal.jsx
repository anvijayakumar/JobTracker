import { useState } from "react";
import toast from "react-hot-toast";
import Modal from "../Modal";
import { createJob } from "../../services/jobService";

const AddJobModal = ({ isOpen, onClose, onJobCreated }) => {
  const [formData, setFormData] = useState({
    company: "",
    role: "",
    status: "WISHLIST",
    priority: "MEDIUM",
    description: "",
    jobLink: "",
    appliedDate: "",
    notes: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.company || !formData.role) {
      toast.error("Company and role are required");
      return;
    }

    try {
      setLoading(true);
      const cleanedData = {
        ...formData,
        jobLink: formData.jobLink || null,
        appliedDate: formData.appliedDate || null,
        notes: formData.notes || null,
      };
      const newJob = await createJob(cleanedData);
      onJobCreated(newJob);
      toast.success("Job added successfully");
      setFormData({
        company: "",
        role: "",
        status: "WISHLIST",
        priority: "MEDIUM",
        jobLink: "",
        appliedDate: "",
        notes: "",
      });
      onClose();
    } catch (err) {
      console.error(err);
      toast.error("Failed to create job");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add New Job">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Company</label>
          <input
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
            className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-slate-400"
            placeholder="Google"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Role</label>
          <input
            type="text"
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-slate-400"
            placeholder="Frontend Developer"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full border border-slate-300 rounded-xl px-4 py-3"
          >
            <option value="WISHLIST">Wishlist</option>
            <option value="APPLIED">Applied</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Job Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Paste job description..."
            rows={2}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-slate-900"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Priority</label>
          <select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            className="w-full border border-slate-300 rounded-xl px-4 py-3"
          >
            <option value="HIGH">High</option>
            <option value="MEDIUM">Medium</option>
            <option value="LOW">Low</option>
          </select>
        </div>

        <div className="pt-2">
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3">
            Optional Details
          </h3>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Job Link</label>

          <input
            type="text"
            name="jobLink"
            value={formData.jobLink}
            onChange={handleChange}
            className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-slate-400"
            placeholder="https://company.com/job"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Applied Date</label>

          <input
            type="date"
            name="appliedDate"
            value={formData.appliedDate}
            onChange={handleChange}
            className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-slate-400"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Notes</label>

          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            rows={4}
            className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-slate-400 resize-none"
            placeholder="Interview prep, referral info, recruiter notes..."
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-slate-900 text-white py-3 rounded-xl hover:bg-slate-800 transition disabled:opacity-50"
        >
          {loading ? "Creating..." : "Add Job"}
        </button>
      </form>
    </Modal>
  );
};

export default AddJobModal;
