import { useState, useEffect, useRef, useContext } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import 'highlight.js/styles/github.css';
import {
  Bot,
  Plus,
  Send,
  Trash2,
  MessageSquare,
  BookOpen,
  Code2,
  ListChecks,
  FileText,
  Copy,
  Check,
  PanelLeft,
  X,
} from 'lucide-react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import './MentorAI.css';

const SUGGESTED_PROMPTS = [
  {
    title: 'Explain a difficult topic.',
    description: 'Break complex concepts into simple, clear steps.',
    prompt: 'Explain dynamic programming in simple, beginner-friendly steps with a small example.',
    icon: BookOpen,
  },
  {
    title: 'Help me with programming.',
    description: 'Understand code, fix bugs, or learn best practices.',
    prompt: 'Help me understand how hash maps work in JavaScript with a practical coding example.',
    icon: Code2,
  },
  {
    title: 'Solve a question step by step.',
    description: 'Walk through the reasoning before writing code.',
    prompt: 'Solve the Two Sum problem step by step, from the brute-force idea to the optimal approach.',
    icon: ListChecks,
  },
  {
    title: 'Create short study notes.',
    description: 'Turn a topic into concise, exam-ready notes.',
    prompt: 'Create short study notes on Binary Search including intuition, time complexity, and edge cases.',
    icon: FileText,
  },
];

// Recursively extracts raw text from React children for the code copy button
const extractTextFromChildren = (node) => {
  if (typeof node === 'string' || typeof node === 'number') {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(extractTextFromChildren).join('');
  }
  if (node && typeof node === 'object' && node.props?.children) {
    return extractTextFromChildren(node.props.children);
  }
  return '';
};

const CodeBlock = ({ children }) => {
  const [copied, setCopied] = useState(false);

  const codeChild = Array.isArray(children) ? children[0] : children;
  const className = codeChild?.props?.className || '';
  const languageMatch = className.match(/language-([\w-]+)/);
  const language = languageMatch ? languageMatch[1] : 'code';
  const rawCode = extractTextFromChildren(codeChild).replace(/\n$/, '');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(rawCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API may be unavailable in some restricted contexts
    }
  };

  return (
    <div className="mentor-code-block">
      <div className="mentor-code-header">
        <span>{language}</span>
        <button type="button" className="mentor-copy-btn" onClick={handleCopy}>
          {copied ? <Check size={13} /> : <Copy size={13} />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <pre>{children}</pre>
    </div>
  );
};

const MentorAI = () => {
  const { user } = useContext(AuthContext);

  const [conversations, setConversations] = useState([]);
  const [activeConversationId, setActiveConversationId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');

  const [historyLoading, setHistoryLoading] = useState(true);
  const [conversationLoading, setConversationLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [historyDrawerOpen, setHistoryDrawerOpen] = useState(false);

  const messagesAreaRef = useRef(null);
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  // Load saved conversations when Mentor AI opens
  useEffect(() => {
    let isMounted = true;

    const loadHistory = async () => {
      try {
        const res = await api.get('/mentor/history');
        if (isMounted && res.data.success) {
          setConversations(res.data.conversations || []);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.response?.data?.message || 'Failed to load previous conversations.');
        }
      } finally {
        if (isMounted) {
          setHistoryLoading(false);
        }
      }
    };

    loadHistory();

    return () => {
      isMounted = false;
    };
  }, []);

  // Auto-scroll to the newest message during active chat; keep welcome screen at top
  useEffect(() => {
    if (messages.length > 0 || sending) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    } else if (messagesAreaRef.current) {
      messagesAreaRef.current.scrollTop = 0;
    }
  }, [messages, sending]);

  // Adjust textarea height smoothly as the user types
  const adjustTextareaHeight = (el) => {
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  };

  const handleInputChange = (e) => {
    setInput(e.target.value);
    if (error) setError('');
    adjustTextareaHeight(e.target);
  };

  const handleNewChat = () => {
    if (sending) return;
    setActiveConversationId(null);
    setMessages([]);
    setError('');
    setHistoryDrawerOpen(false);
    setTimeout(() => textareaRef.current?.focus(), 0);
  };

  const handleSelectConversation = async (conversationId) => {
    if (sending || conversationId === activeConversationId) {
      setHistoryDrawerOpen(false);
      return;
    }

    try {
      setConversationLoading(true);
      setError('');
      const res = await api.get(`/mentor/history/${conversationId}`);
      if (res.data.success && res.data.conversation) {
        setActiveConversationId(res.data.conversation._id);
        setMessages(res.data.conversation.messages || []);
      }
      setHistoryDrawerOpen(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load conversation.');
    } finally {
      setConversationLoading(false);
    }
  };

  const handleDeleteConversation = async (e, conversationId) => {
    e.stopPropagation();
    if (sending) return;

    if (!window.confirm('Are you sure you want to delete this conversation?')) {
      return;
    }

    try {
      const res = await api.delete(`/mentor/history/${conversationId}`);
      if (res.data.success) {
        setConversations((prev) => prev.filter((conv) => conv._id !== conversationId));
        if (activeConversationId === conversationId) {
          setActiveConversationId(null);
          setMessages([]);
        }
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete conversation.');
    }
  };

  const handlePromptCardClick = (promptText) => {
    setInput(promptText);
    setError('');
    setTimeout(() => {
      if (textareaRef.current) {
        textareaRef.current.focus();
        adjustTextareaHeight(textareaRef.current);
      }
    }, 0);
  };

  const handleSendMessage = async (e) => {
    if (e) e.preventDefault();
    if (sending) return;

    const trimmed = input.trim();
    if (!trimmed) {
      setError('Please enter a message before sending.');
      return;
    }

    const optimisticUserMessage = {
      role: 'user',
      content: trimmed,
      timestamp: new Date().toISOString(),
    };

    // Display user message immediately and lock submission while awaiting AI
    setMessages((prev) => [...prev, optimisticUserMessage]);
    setInput('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
    setError('');
    setSending(true);

    try {
      const res = await api.post('/mentor/chat', {
        message: trimmed,
        conversationId: activeConversationId,
      });

      if (res.data.success) {
        const savedConversation = res.data.conversation;
        setActiveConversationId(res.data.conversationId);
        setMessages(savedConversation?.messages || []);

        // Update history sidebar with the latest title and ordering
        if (savedConversation) {
          setConversations((prev) => {
            const remaining = prev.filter((c) => c._id !== savedConversation._id);
            return [
              {
                _id: savedConversation._id,
                title: savedConversation.title,
                createdAt: savedConversation.createdAt,
                updatedAt: savedConversation.updatedAt,
              },
              ...remaining,
            ];
          });
        }
      }
    } catch (err) {
      // Remove unsaved optimistic message and restore input so the user can retry
      setMessages((prev) => prev.slice(0, -1));
      setInput(trimmed);
      setTimeout(() => adjustTextareaHeight(textareaRef.current), 0);
      setError(
        err.response?.data?.message ||
          'Mentor AI could not respond right now. Please try again.'
      );
    } finally {
      setSending(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const activeConversation = conversations.find((c) => c._id === activeConversationId);
  const userInitial = user?.name?.charAt(0).toUpperCase() || 'U';

  return (
    <div className="mentor-workspace">
      {/* Mobile History Drawer Backdrop */}
      <div
        className={`mentor-history-backdrop ${historyDrawerOpen ? 'open' : ''}`}
        onClick={() => setHistoryDrawerOpen(false)}
      />

      {/* Previous Conversations Sidebar */}
      <aside className={`mentor-history-panel ${historyDrawerOpen ? 'open' : ''}`}>
        <div className="mentor-history-header">
          <button
            type="button"
            className="btn btn-primary mentor-new-chat-btn"
            onClick={handleNewChat}
            disabled={sending}
          >
            <Plus size={16} />
            <span>New Chat</span>
          </button>

          <button
            type="button"
            className="mentor-history-close-btn"
            onClick={() => setHistoryDrawerOpen(false)}
            aria-label="Close conversation history"
          >
            <X size={16} />
          </button>
        </div>

        <div className="mentor-history-list">
          <div className="mentor-history-label">Conversations</div>

          {historyLoading ? (
            <div className="mentor-history-empty">Loading chats...</div>
          ) : conversations.length === 0 ? (
            <div className="mentor-history-empty">
              No saved chats yet. Start a conversation below!
            </div>
          ) : (
            conversations.map((conv) => (
              <div
                key={conv._id}
                role="button"
                tabIndex={0}
                className={`mentor-history-item ${
                  conv._id === activeConversationId ? 'active' : ''
                }`}
                onClick={() => handleSelectConversation(conv._id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSelectConversation(conv._id);
                  }
                }}
              >
                <div className="mentor-history-item-main">
                  <MessageSquare size={15} style={{ flexShrink: 0 }} />
                  <span className="mentor-history-title" title={conv.title}>
                    {conv.title}
                  </span>
                </div>

                <button
                  type="button"
                  className="mentor-history-delete-btn"
                  onClick={(e) => handleDeleteConversation(e, conv._id)}
                  aria-label={`Delete ${conv.title}`}
                  title="Delete conversation"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))
          )}
        </div>
      </aside>

      {/* Main Chat Area */}
      <section className="mentor-chat-panel">
        {/* Chat Top Header */}
        <header className="mentor-chat-header">
          <div className="mentor-chat-header-left">
            <button
              type="button"
              className="mentor-history-toggle-btn"
              onClick={() => setHistoryDrawerOpen(true)}
            >
              <PanelLeft size={16} />
              <span>History</span>
            </button>

            <div className="mentor-header-badge">
              <Bot size={18} />
            </div>

            <div style={{ minWidth: 0 }}>
              <div className="mentor-header-title">
                {activeConversation ? activeConversation.title : 'Mentor AI'}
              </div>
              <div className="mentor-header-subtitle">
                Study & programming assistant
              </div>
            </div>
          </div>

          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={handleNewChat}
            disabled={sending}
          >
            <Plus size={14} />
            <span>New Chat</span>
          </button>
        </header>

        {/* Scrollable Chat Messages or Welcome Screen */}
        <div className="mentor-messages-area" ref={messagesAreaRef}>
          <div className="mentor-messages-inner">
            {conversationLoading ? (
              <div className="mentor-welcome">
                <p className="mentor-welcome-subtext">Loading conversation...</p>
              </div>
            ) : messages.length === 0 ? (
              <div className="mentor-welcome">
                <div className="mentor-welcome-icon">
                  <Bot size={26} />
                </div>
                <h1 className="mentor-welcome-heading">How can I help you today?</h1>
                <p className="mentor-welcome-subtext">
                  Ask academic questions, debug code, explore algorithms step by step, or
                  turn tough topics into clear study notes.
                </p>

                <div className="mentor-prompt-grid">
                  {SUGGESTED_PROMPTS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.title}
                        type="button"
                        className="mentor-prompt-card"
                        onClick={() => handlePromptCardClick(item.prompt)}
                      >
                        <div className="mentor-prompt-icon">
                          <Icon size={17} />
                        </div>
                        <div>
                          <div className="mentor-prompt-title">{item.title}</div>
                          <div className="mentor-prompt-desc">{item.description}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <>
                {messages.map((msg, index) => {
                  const isUser = msg.role === 'user';
                  return (
                    <div
                      key={`${msg.role}-${index}`}
                      className={`mentor-message-row ${isUser ? 'user' : 'assistant'}`}
                    >
                      {!isUser && (
                        <div className="mentor-avatar assistant" aria-hidden="true">
                          <Bot size={16} />
                        </div>
                      )}

                      <div className={`mentor-bubble ${isUser ? 'user' : 'assistant'}`}>
                        {isUser ? (
                          msg.content
                        ) : (
                          <div className="mentor-markdown">
                            <ReactMarkdown
                              remarkPlugins={[remarkGfm]}
                              rehypePlugins={[rehypeHighlight]}
                              components={{
                                pre: ({ children }) => <CodeBlock>{children}</CodeBlock>,
                              }}
                            >
                              {msg.content}
                            </ReactMarkdown>
                          </div>
                        )}
                      </div>

                      {isUser && (
                        <div className="mentor-avatar user" aria-hidden="true">
                          {userInitial}
                        </div>
                      )}
                    </div>
                  );
                })}

                {sending && (
                  <div className="mentor-message-row assistant">
                    <div className="mentor-avatar assistant" aria-hidden="true">
                      <Bot size={16} />
                    </div>
                    <div className="mentor-bubble assistant">
                      <div className="mentor-typing">
                        <div className="mentor-dots" aria-hidden="true">
                          <span />
                          <span />
                          <span />
                        </div>
                        <span>Mentor AI is thinking...</span>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Bottom Message Input Composer */}
        <div className="mentor-composer-wrap">
          <div className="mentor-composer-inner">
            {error && <div className="alert-error mentor-error-banner">{error}</div>}

            <form className="mentor-composer-box" onSubmit={handleSendMessage}>
              <textarea
                ref={textareaRef}
                rows={1}
                className="mentor-textarea"
                placeholder="Ask Mentor AI a concept, coding question, or doubt..."
                value={input}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                disabled={sending}
                maxLength={4000}
              />

              <button
                type="submit"
                className="btn btn-primary mentor-send-btn"
                disabled={sending || !input.trim()}
                aria-label="Send message"
                title="Send message"
              >
                <Send size={16} />
              </button>
            </form>

            <div className="mentor-composer-hint">
              Press Enter to send, Shift + Enter for a new line.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MentorAI;
