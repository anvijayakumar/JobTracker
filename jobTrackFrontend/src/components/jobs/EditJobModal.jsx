import { useEffect, useState } from "react";
import Modal from "../Modal";

const EditJobModal = ({
  isOpen,
  onClose,
  onSubmit,
  job,
}) => {

  const [formData, setFormData] = useState({
    company: "",
    role: "",
    status: "WISHLIST",
    priority: "MEDIUM",
    jobLink: "",
    appliedDate: "",
    notes: "",
  });

  useEffect(() => {

    if (job) {

      setFormData({
        company: job.company || "",
        role: job.role || "",
        status: job.status || "WISHLIST",
        priority: job.priority || "MEDIUM",
        jobLink: job.jobLink || "",
        appliedDate: job.appliedDate || "",
        notes: job.notes || "",
      });

    }

  }, [job]);

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  const handleSubmit = (e) => {

    e.preventDefault();
    onSubmit(formData);

  };

  return (

    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Edit Job"
    >

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >

        <div>

          <label className="block text-sm font-medium mb-2">
            Company *
          </label>

          <input
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
            required
            className="w-full border border-slate-300 rounded-xl px-4 py-3"
          />

        </div>

        <div>

          <label className="block text-sm font-medium mb-2">
            Role *
          </label>

          <input
            type="text"
            name="role"
            value={formData.role}
            onChange={handleChange}
            required
            className="w-full border border-slate-300 rounded-xl px-4 py-3"
          />

        </div>

        <div className="grid grid-cols-2 gap-4">

          <div>

            <label className="block text-sm font-medium mb-2">
              Status
            </label>

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full border border-slate-300 rounded-xl px-4 py-3"
            >
              <option value="WISHLIST">Wishlist</option>
              <option value="APPLIED">Applied</option>
              <option value="INTERVIEW">Interview</option>
              <option value="OFFER">Offer</option>
              <option value="REJECTED">Rejected</option>
            </select>

          </div>

          <div>

            <label className="block text-sm font-medium mb-2">
              Priority
            </label>

            <select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              className="w-full border border-slate-300 rounded-xl px-4 py-3"
            >
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High</option>
            </select>

          </div>

        </div>

        <div>

          <label className="block text-sm font-medium mb-2">
            Job Link
          </label>

          <input
            type="text"
            name="jobLink"
            value={formData.jobLink}
            onChange={handleChange}
            className="w-full border border-slate-300 rounded-xl px-4 py-3"
          />

        </div>

        <div>

          <label className="block text-sm font-medium mb-2">
            Applied Date
          </label>

          <input
            type="date"
            name="appliedDate"
            value={formData.appliedDate}
            onChange={handleChange}
            className="w-full border border-slate-300 rounded-xl px-4 py-3"
          />

        </div>

        <div>

          <label className="block text-sm font-medium mb-2">
            Notes
          </label>

          <textarea
            name="notes"
            rows={4}
            value={formData.notes}
            onChange={handleChange}
            className="w-full border border-slate-300 rounded-xl px-4 py-3"
          />

        </div>

        <button
          type="submit"
          className="w-full bg-slate-900 text-white py-3 rounded-xl hover:bg-slate-800"
        >
          Save Changes
        </button>

      </form>

    </Modal>
  );
};

export default EditJobModal;