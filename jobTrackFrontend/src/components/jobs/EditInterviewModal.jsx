import { useState, useEffect } from "react";
import Modal from "../Modal";

const EditInterviewModal = ({
  isOpen,
  onClose,
  onSubmit,
  interview,
  loading,
}) => {
  const [formData, setFormData] = useState({
    feedback: "",
    result: "PENDING",
  });

  useEffect(() => {
    if (interview) {
      setFormData({
        feedback: interview.feedback || "",
        result: interview.result || "PENDING",
      });
    }
  }, [interview]);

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
    <Modal isOpen={isOpen} onClose={onClose} title="Edit Interview Round">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium mb-2">Result</label>
          <select
            name="result"
            value={formData.result}
            onChange={handleChange}
            className="w-full border border-slate-300 rounded-xl px-4 py-3"
          >
            <option value="PENDING">Pending</option>
            <option value="PASS">Pass</option>
            <option value="FAIL">Fail</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Feedback</label>

          <textarea
            name="feedback"
            value={formData.feedback}
            onChange={handleChange}
            rows={4}
            placeholder="Interview feedback..."
            className="w-full border border-slate-300 rounded-xl px-4 py-3"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-slate-900 text-white py-3 rounded-xl hover:bg-slate-800 disabled:opacity-50"
        >
          {loading ? "Updating..." : "Update Round"}
        </button>
      </form>
    </Modal>
  );
};

export default EditInterviewModal;
