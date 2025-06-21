import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
} from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Smile, Send, RefreshCcw, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useGroqChat } from "@/hooks/useGroqChat";
import { cn } from "@/lib/utils";

/**
 * ChatPage Component
 * A responsive chat interface powered by Groq/Llama for VibeMeter Assistant.
 */
export default function ChatPage() {
  // Use Groq chat hook for Llama-powered conversations
  const {
    messages,
    isLoading,
    error,
    sendMessage,
    clearChat,
    getInsights
  } = useGroqChat();

  // State variables for managing the chat interface
  const [inputMessage, setInputMessage] = useState<string>("");
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Common emoji options for the emoji picker
  const emojis = useMemo(() => ["😊", "👍", "🎉", "❤️", "🙏", "👋"], []);

  // Refs for DOM manipulation
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Predefined suggestions for employee engagement topics
  const suggestions = useMemo(() => [
    "How can I improve team morale?",
    "What are signs of employee burnout?", 
    "Best practices for remote work engagement",
    "How to conduct effective feedback sessions?",
    "Ways to recognize employee achievements"
  ], []);

  /**
   * Auto-scrolls to the bottom of the chat container
   */
  const scrollToBottom = useCallback(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, []);

  // Auto-scroll when new messages arrive
  useEffect(() => {
    requestAnimationFrame(scrollToBottom);
  }, [messages, isLoading, scrollToBottom]);

  // Show suggestions when there are messages but not loading
  useEffect(() => {
    setShowSuggestions(messages.length > 1 && !isLoading);
  }, [messages, isLoading]);

  /**
   * Form submission handler for sending messages
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputMessage.trim()) {
      sendMessage(inputMessage);
      setInputMessage("");
      setShowSuggestions(false);
    }
  };

  /**
   * Keyboard handler for the textarea
   */
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  /**
   * Adds an emoji to the current input message
   */
  const addEmoji = (emoji: string) => {
    setInputMessage(prev => prev + emoji);
    setShowEmojiPicker(false);
    textareaRef.current?.focus();
  };

  /**
   * Sends a predefined suggestion as a message
   */
  const handleSuggestionClick = (suggestion: string) => {
    sendMessage(suggestion);
    setShowSuggestions(false);
  };

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Avatar className="h-10 w-10">
              <AvatarImage src="/api/placeholder/40/40" alt="VibeMeter Assistant" />
              <AvatarFallback className="bg-blue-500 text-white">VA</AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-xl font-bold text-gray-800 dark:text-white">
                VibeMeter Assistant
              </h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Powered by Llama AI • {isLoading ? "Thinking..." : "Online"}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={getInsights}
              disabled={isLoading}
              className="hidden sm:flex"
            >
              <Lightbulb className="h-4 w-4 mr-2" />
              Get Insights
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={clearChat}
              disabled={isLoading}
            >
              <RefreshCcw className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border-l-4 border-red-400 p-4 mx-4 mt-4">
          <div className="flex">
            <div className="text-red-700">
              <p className="text-sm">{error}</p>
            </div>
          </div>
        </div>
      )}

      {/* Chat Messages */}
      <div 
        ref={chatContainerRef}
        className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar"
      >
        {messages.map((message) => (
          <div
            key={message.id}
            className={cn(
              "flex",
              message.sender === "user" ? "justify-end" : "justify-start"
            )}
          >
            <div
              className={cn(
                "max-w-[80%] sm:max-w-[70%] px-4 py-3 rounded-2xl shadow-sm",
                message.sender === "user"
                  ? "bg-blue-500 text-white rounded-br-md"
                  : "bg-white dark:bg-gray-700 text-gray-800 dark:text-white rounded-bl-md border border-gray-200 dark:border-gray-600"
              )}
            >
              <p className="text-sm leading-relaxed whitespace-pre-wrap">
                {message.text}
              </p>
              <p className={cn(
                "text-xs mt-2 opacity-70",
                message.sender === "user" ? "text-blue-100" : "text-gray-500 dark:text-gray-400"
              )}>
                {message.timestamp.toLocaleTimeString([], { 
                  hour: '2-digit', 
                  minute: '2-digit' 
                })}
              </p>
            </div>
          </div>
        ))}

        {/* Loading indicator */}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white dark:bg-gray-700 rounded-2xl rounded-bl-md px-4 py-3 shadow-sm border border-gray-200 dark:border-gray-600">
              <div className="flex items-center space-x-2">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                </div>
                <span className="text-sm text-gray-500 dark:text-gray-400">AI is thinking...</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Suggestions */}
      {showSuggestions && !isLoading && (
        <div className="px-4 pb-2">
          <div className="flex flex-wrap gap-2">
            {suggestions.slice(0, 3).map((suggestion, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                onClick={() => handleSuggestionClick(suggestion)}
                className="text-xs bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600"
              >
                {suggestion}
              </Button>
            ))}
          </div>
        </div>
      )}

      {/* Input Area */}
      <div className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 p-4">
        <form onSubmit={handleSubmit} className="flex items-end space-x-3">
          <div className="flex-1 relative">
            <textarea
              ref={textareaRef}
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about employee engagement, team morale, or workplace insights..."
              disabled={isLoading}
              className="w-full resize-none rounded-2xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 px-4 py-3 pr-12 text-sm placeholder-gray-500 dark:placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 disabled:opacity-50 dark:text-white"
              rows={1}
              style={{
                minHeight: "48px",
                maxHeight: "120px",
              }}
            />
            <div className="absolute right-3 bottom-3 flex items-center space-x-1">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                disabled={isLoading}
                className="h-6 w-6 p-0 hover:bg-gray-200 dark:hover:bg-gray-600"
              >
                <Smile className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <Button
            type="submit"
            disabled={isLoading || !inputMessage.trim()}
            className="h-12 w-12 rounded-full bg-blue-500 hover:bg-blue-600 disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
          </Button>
        </form>

        {/* Emoji Picker */}
        {showEmojiPicker && (
          <Card className="absolute bottom-20 right-4 z-10 bg-white dark:bg-gray-800 shadow-lg">
            <CardContent className="p-3">
              <div className="grid grid-cols-6 gap-2">
                {emojis.map((emoji) => (
                  <Button
                    key={emoji}
                    variant="ghost"
                    size="sm"
                    onClick={() => addEmoji(emoji)}
                    className="h-8 w-8 p-0 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    {emoji}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        )}      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #c1c1c1;
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #a8a8a8;
        }
      `}</style>
    </div>
  );
}
