import MessageBubble from './MessageBubble.jsx'

export default function MessageList({ messages }) {
  return (
    <div className="card flex h-96 flex-col gap-3 overflow-y-auto">
      {messages.length === 0 && <p className="m-auto text-sm text-gray-500">No messages yet</p>}
      {messages.map((message) => (
        <MessageBubble key={message.id} {...message} />
      ))}
    </div>
  )
}
