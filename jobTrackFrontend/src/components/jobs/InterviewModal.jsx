import { useState } from 'react'

import toast from 'react-hot-toast'

import Modal from '../Modal'

const InterviewModal = ({
  isOpen,
  onClose,
  onSubmit,
}) => {

  const [formData, setFormData] = useState({
    roundName: '',
    date: '',
    result: 'PENDING',
    feedback: '',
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

    if (!formData.roundName || !formData.date) {

      toast.error('Round name and date required')

      return
    }

    try {

      setLoading(true)

      await onSubmit({
        ...formData,
        feedback: formData.feedback || null,
      })

      setFormData({
        roundName: '',
        date: '',
        result: 'PENDING',
        feedback: '',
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
      title="Add Interview Round"
    >

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >

        <div>

          <label className="block mb-2 text-sm font-medium">
            Round Name
          </label>

          <input
            type="text"
            name="roundName"
            value={formData.roundName}
            onChange={handleChange}
            placeholder="Technical Round 1"
            className="w-full border border-slate-300 rounded-xl px-4 py-3"
          />

        </div>

        <div>

          <label className="block mb-2 text-sm font-medium">
            Interview Date
          </label>

          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="w-full border border-slate-300 rounded-xl px-4 py-3"
          />

        </div>

        <div>

          <label className="block mb-2 text-sm font-medium">
            Result
          </label>

          <select
            name="result"
            value={formData.result}
            onChange={handleChange}
            className="w-full border border-slate-300 rounded-xl px-4 py-3"
          >

            <option value="PENDING">
              Pending
            </option>

            <option value="PASS">
              Pass
            </option>

            <option value="FAIL">
              Fail
            </option>

          </select>

        </div>

        <div>

          <label className="block mb-2 text-sm font-medium">
            Feedback
          </label>

          <textarea
            name="feedback"
            value={formData.feedback}
            onChange={handleChange}
            rows={4}
            placeholder="Optional feedback..."
            className="w-full border border-slate-300 rounded-xl px-4 py-3 resize-none"
          />

        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-slate-900 text-white py-3 rounded-xl hover:bg-slate-800 transition"
        >
          {loading
            ? 'Saving...'
            : 'Add Interview Round'}
        </button>

      </form>

    </Modal>
  )
}

export default InterviewModal