import { useState } from 'react'

import toast from 'react-hot-toast'

import Modal from '../Modal'

const RejectionModal = ({
  isOpen,
  onClose,
  onSubmit,
  interviewRounds = [],
}) => {

  const [formData, setFormData] = useState({
    rejectedRound: '',
    reason: '',
    notes: '',
  })

  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {

    e.preventDefault()

    try {

      setLoading(true)

      await onSubmit({
        rejectedRound:
          formData.rejectedRound || null,

        reason:
          formData.reason || null,

        notes:
          formData.notes || null,
      })

      setFormData({
        rejectedRound: '',
        reason: '',
        notes: '',
      })

    } catch (error) {

      console.error(error)

    } finally {

      setLoading(false)
    }
  }

  return (

    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Add Rejection Insight"
    >

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >

        <div>

          <label className="block mb-2 text-sm font-medium">
            Rejected Round
          </label>

          <select
            name="rejectedRound"
            value={formData.rejectedRound}
            onChange={handleChange}
            className="w-full border border-slate-300 rounded-xl px-4 py-3"
          >

            <option value="">
              Select Round
            </option>

            {interviewRounds.map((round) => (

              <option
                key={round.id}
                value={round.roundName}
              >
                {round.roundName}
              </option>

            ))}

          </select>

        </div>

        <div>

          <label className="block mb-2 text-sm font-medium">
            Reason
          </label>

          <input
            type="text"
            name="reason"
            value={formData.reason}
            onChange={handleChange}
            placeholder="Better candidate selected"
            className="w-full border border-slate-300 rounded-xl px-4 py-3"
          />

        </div>

        <div>

          <label className="block mb-2 text-sm font-medium">
            Notes
          </label>

          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            rows={4}
            placeholder="Optional notes..."
            className="w-full border border-slate-300 rounded-xl px-4 py-3 resize-none"
          />

        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-red-500 text-white py-3 rounded-xl hover:bg-red-600 transition"
        >
          {loading
            ? 'Saving...'
            : 'Add Rejection'}
        </button>

      </form>

    </Modal>
  )
}

export default RejectionModal