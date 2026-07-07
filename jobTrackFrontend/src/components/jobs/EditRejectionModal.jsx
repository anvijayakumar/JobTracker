import { useEffect, useState } from "react";
import Modal from "../Modal";

const EditRejectionModal = ({
  isOpen,
  onClose,
  onSubmit,
  rejection,
}) => {

  const [formData, setFormData] = useState({
    rejectedRound: "",
    reason: "",
    notes: "",
  });

  useEffect(() => {
    if (rejection) {
      setFormData({
        rejectedRound:
          rejection.rejectedRound || "",

        reason:
          rejection.reason || "",

        notes:
          rejection.notes || "",
      });
    }
  }, [rejection]);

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
      title="Edit Rejection Insight"
    >
      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >

        {/* Rejected Round */}
        <div>
          <label className="block text-sm font-medium mb-2">
            Rejected Round
          </label>

          <input
            type="text"
            name="rejectedRound"
            value={formData.rejectedRound}
            onChange={handleChange}
            placeholder="HR Round"
            className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-red-200"
          />
        </div>

        {/* Reason */}
        <div>
          <label className="block text-sm font-medium mb-2">
            Reason
          </label>

          <textarea
            name="reason"
            value={formData.reason}
            onChange={handleChange}
            rows={3}
            placeholder="Better candidate selected..."
            className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none resize-none focus:ring-2 focus:ring-red-200"
          />
        </div>

        {/* Notes */}
        <div>
          <label className="block text-sm font-medium mb-2">
            Notes
          </label>

          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            rows={4}
            placeholder="Need stronger backend depth..."
            className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none resize-none focus:ring-2 focus:ring-red-200"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl font-semibold transition"
        >
          Update Rejection Insight
        </button>
      </form>
    </Modal>
  );
};

export default EditRejectionModal;