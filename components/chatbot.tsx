"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { MessageCircle, X, Send, Bot, User, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

interface Message {
  id: string
  text: string
  isBot: boolean
  timestamp: Date
}

type ApiMessage = {
  role: "user" | "assistant"
  content: string
}

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hi there! 👋 I'm your Smart Food Assistant. How can I help you find the perfect meal today?",
      isBot: true,
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  const handleSend = async () => {
    if (!inputValue.trim()) return
    if (isTyping) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      isBot: false,
      timestamp: new Date(),
    }

    // Build the full conversation (previous + new user message)
    const conversationForApi: ApiMessage[] = [...messages, userMessage].map((m) => ({
      role: m.isBot ? "assistant" : "user",
      content: m.text,
    }))

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsTyping(true)

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: conversationForApi }),
      })

      const data = (await res.json().catch(() => null)) as { reply?: string; error?: string; details?: string } | null

      if (!res.ok) {
        const errText = data?.error ? `${data.error}${data.details ? `\n${data.details}` : ""}` : "Request failed"
        throw new Error(errText)
      }

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: data?.reply ?? "Sorry—no response was generated.",
        isBot: true,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, botMessage])
    } catch (e) {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "Sorry — I couldn't reach the AI service. Please try again in a moment.",
        isBot: true,
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, botMessage])
    } finally {
      setIsTyping(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={cn(
          "fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3 rounded-full bg-primary text-primary-foreground shadow-2xl shadow-primary/30 transition-all duration-300 hover:scale-105 hover:shadow-primary/40",
          isOpen && "scale-0 opacity-0",
        )}
      >
        <div className="relative">
          <MessageCircle className="h-6 w-6" />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full animate-pulse" />
        </div>
        <span className="font-medium hidden sm:inline">Chat with us</span>
      </button>

      {/* Chat Window */}
      <div
        className={cn(
          "fixed bottom-6 right-6 z-50 w-[calc(100vw-3rem)] sm:w-[400px] h-[550px] max-h-[calc(100vh-3rem)] bg-card rounded-2xl shadow-2xl border border-border flex flex-col overflow-hidden transition-all duration-300",
          isOpen ? "scale-100 opacity-100" : "scale-95 opacity-0 pointer-events-none",
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-primary text-primary-foreground">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center">
              <Bot className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold">Smart Food Assistant</h3>
              <div className="flex items-center gap-1.5 text-sm opacity-90">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span>Online</span>
              </div>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="text-primary-foreground hover:bg-primary-foreground/20"
            onClick={() => setIsOpen(false)}
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-secondary/20">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                "flex gap-3 animate-in slide-in-from-bottom-2 duration-200",
                message.isBot ? "flex-row" : "flex-row-reverse",
              )}
            >
              <div
                className={cn(
                  "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center",
                  message.isBot ? "bg-primary/10" : "bg-accent/10",
                )}
              >
                {message.isBot ? <Bot className="h-4 w-4 text-primary" /> : <User className="h-4 w-4 text-accent" />}
              </div>
              <div
                className={cn(
                  "max-w-[75%] px-4 py-2.5 rounded-2xl text-sm",
                  message.isBot
                    ? "bg-card text-card-foreground rounded-tl-sm shadow-sm"
                    : "bg-primary text-primary-foreground rounded-tr-sm",
                )}
              >
                {message.text}
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex gap-3 animate-in slide-in-from-bottom-2 duration-200">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                <Bot className="h-4 w-4 text-primary" />
              </div>
              <div className="bg-card px-4 py-3 rounded-2xl rounded-tl-sm shadow-sm">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" />
                  <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce [animation-delay:0.1s]" />
                  <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce [animation-delay:0.2s]" />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Actions */}
        <div className="px-4 py-2 border-t border-border bg-card/50">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {["Best restaurants", "Offers today", "Veg options", "Quick delivery"].map((action) => (
              <Button
                key={action}
                variant="outline"
                size="sm"
                className="flex-shrink-0 text-xs rounded-full hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors bg-transparent"
                onClick={() => {
                  setInputValue(action)
                  inputRef.current?.focus()
                }}
              >
                <Sparkles className="h-3 w-3 mr-1" />
                {action}
              </Button>
            ))}
          </div>
        </div>

        {/* Input */}
        <div className="p-4 border-t border-border bg-card">
          <div className="flex gap-2">
            <Input
              ref={inputRef}
              placeholder="Type your message..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyPress}
              className="flex-1 rounded-full bg-secondary/50 border-transparent focus:border-primary"
            />
            <Button
              size="icon"
              className="rounded-full bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all hover:shadow-primary/30"
              onClick={handleSend}
              disabled={!inputValue.trim() || isTyping}
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}
