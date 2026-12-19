import { useState, type FormEvent } from 'react'
import { EMPTY_REPLY, replyProblem, sendReply, type Reply } from '../lib/rsvp'

export type RsvpStatus = 'idle' | 'sending' | 'sent' | 'mailed'

/**
 * Holds the RSVP form's values and sends them.
 * @returns The reply so far, its status and error, and the actions the form needs.
 */
export function useRsvpForm() {
  const [reply, setReply] = useState<Reply>(EMPTY_REPLY)
  const [status, setStatus] = useState<RsvpStatus>('idle')
  const [error, setError] = useState('')

  /** Changes one field of the reply. */
  const set = <K extends keyof Reply>(field: K, value: Reply[K]) => setReply((r) => ({ ...r, [field]: value }))

  /** Checks the reply and sends it, showing a message if something is wrong. */
  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const problem = replyProblem(reply)
    setError(problem)
    if (problem) return
    setStatus('sending')
    try {
      setStatus(await sendReply(reply))
    } catch (err) {
      setStatus('idle')
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    }
  }

  /** Reopens the form so the guest can change their reply. */
  const edit = () => setStatus('idle')

  return { reply, status, error, set, submit, edit }
}

export type RsvpForm = ReturnType<typeof useRsvpForm>
