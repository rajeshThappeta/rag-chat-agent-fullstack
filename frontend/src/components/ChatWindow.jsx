import { useState } from 'react'
import { Link } from 'react-router'
import MessageInput from './MessageInput.jsx'
import MessageList from './MessageList.jsx'
import { sampleChatReply } from '../sampleData.js'
import { useArticleStore } from '../stores/articleStore.js'

export default function ChatWindow() {
  const articleId = useArticleStore((state) => state.articleId)
  const [messages, setMessages] = useState([])

  const sendMessage = (content) =>
    setMessages((previous) => [
      ...previous,
      { id: crypto.randomUUID(), role: 'user', content },
      {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: sampleChatReply.answer,
        toolName: sampleChatReply.toolResult.name,
      },
    ])

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold text-brand">Chat with an article</h1>
      {!articleId && (
        <p className="text-sm text-gray-700">
          <Link to="/articles" className="text-brand underline">Open an article</Link> first.
        </p>
      )}
      <MessageList messages={messages} />
      <MessageInput onSend={sendMessage} disabled={!articleId} />
    </div>
  )
}
