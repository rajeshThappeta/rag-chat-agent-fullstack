import QueryInput from './QueryInput.jsx'

export default function MessageInput({ onSend, disabled }) {
  return (
    <QueryInput placeholder="Type a message" buttonLabel="Send" onSubmit={onSend} disabled={disabled} />
  )
}
