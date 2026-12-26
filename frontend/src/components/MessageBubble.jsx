import ToolBadge from './ToolBadge.jsx'

export default function MessageBubble({ role, content, toolName }) {
  const isUser = role === 'user'

  return (
    <div
      className={`max-w-[80%] rounded-lg px-4 py-2 wrap-break-word ${
        isUser ? 'self-end bg-brand text-white' : 'self-start bg-gray-100'
      }`}
    >
      <p>{content}</p>
      {toolName && <ToolBadge name={toolName} />}
    </div>
  )
}
