"use client";

import { useState, type FormEvent } from "react";
import { MessageCircle, Send } from "lucide-react";
import { buttonStyles } from "@/components/ui/button";

type Message = { id: number; sender: "me" | "other"; text: string; time: string };
type Conversation = { id: string; name: string; context: string; unread: number; messages: Message[] };

function sampleConversations(role: "student" | "tutor"): Conversation[] {
  const otherName = role === "student" ? "Sample tutor A" : "Sample student A";
  const secondName = role === "student" ? "Sample tutor B" : "Sample student B";
  return [
    {
      id: "conversation-a",
      name: otherName,
      context: "ACCT 201 - sample conversation",
      unread: 1,
      messages: [
        { id: 1, sender: "other", text: "Hi, which ACCT 201 topic would you like to focus on?", time: "Sample message" },
        { id: 2, sender: "me", text: "I would like to review the practice problems.", time: "Sample message" },
        { id: 3, sender: "other", text: "Sounds good. We can work through a few examples together.", time: "Sample message" },
      ],
    },
    {
      id: "conversation-b",
      name: secondName,
      context: "STAT 210 - sample conversation",
      unread: 0,
      messages: [
        { id: 1, sender: "other", text: "Are you available to discuss a statistics question?", time: "Sample message" },
      ],
    },
  ];
}

export function MessageCenterPreview({ role }: { role: "student" | "tutor" }) {
  const [conversations, setConversations] = useState(() => sampleConversations(role));
  const [selectedId, setSelectedId] = useState(conversations[0]?.id ?? "");
  const [draft, setDraft] = useState("");
  const selected = conversations.find((conversation) => conversation.id === selectedId);
  const unreadCount = conversations.reduce((total, conversation) => total + conversation.unread, 0);

  const selectConversation = (id: string) => {
    setSelectedId(id);
    setConversations((current) => current.map((conversation) => conversation.id === id ? { ...conversation, unread: 0 } : conversation));
  };

  const sendPreviewMessage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = draft.trim();
    if (!selected || !text) return;
    setConversations((current) => current.map((conversation) => conversation.id === selected.id ? {
      ...conversation,
      messages: [...conversation.messages, { id: Date.now(), sender: "me", text, time: "Local preview" }],
    } : conversation));
    setDraft("");
  };

  return (
    <section id="messages" aria-labelledby={`messages-heading-${role}`} className="scroll-mt-24 rounded-xl border bg-background p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3"><span className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-primary"><MessageCircle className="size-4" aria-hidden="true" /></span><div><h2 id={`messages-heading-${role}`} className="font-semibold">Messages</h2><p className="mt-0.5 text-xs text-muted-foreground">{unreadCount} unread in sample conversations</p></div></div>
        <span className="rounded-full border bg-muted/40 px-2.5 py-1 text-xs font-medium text-muted-foreground">Preview only</span>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">These conversations are fictional. Opening a conversation or writing a message only changes local preview state; nothing is delivered or saved.</p>

      <div className="mt-4 grid overflow-hidden rounded-lg border md:grid-cols-[0.8fr_1.2fr]">
        <ul aria-label="Sample conversations" className="divide-y border-b md:border-b-0 md:border-r">
          {conversations.map((conversation) => <li key={conversation.id}>
            <button type="button" aria-pressed={selectedId === conversation.id} onClick={() => selectConversation(conversation.id)} className={`w-full p-3 text-left transition-colors hover:bg-muted/50 ${selectedId === conversation.id ? "bg-primary/5" : ""}`}>
              <span className="flex items-center justify-between gap-2"><span className="truncate text-sm font-medium">{conversation.name}</span>{conversation.unread > 0 && <span className="rounded-full bg-primary px-2 py-0.5 text-[11px] font-semibold text-primary-foreground">{conversation.unread} unread</span>}</span>
              <span className="mt-1 block text-xs text-muted-foreground">{conversation.context}</span>
            </button>
          </li>)}
        </ul>

        {selected ? <div className="flex min-h-72 flex-col p-3 sm:p-4">
          <div className="border-b pb-3"><p className="text-sm font-semibold">{selected.name}</p><p className="mt-0.5 text-xs text-muted-foreground">{selected.context}</p></div>
          <ol aria-label="Sample conversation messages" className="flex-1 space-y-3 py-4">
            {selected.messages.map((message) => <li key={message.id} className={`flex ${message.sender === "me" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[88%] rounded-xl px-3 py-2 text-sm leading-relaxed ${message.sender === "me" ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
                <p>{message.text}</p><p className={`mt-1 text-[10px] ${message.sender === "me" ? "text-primary-foreground/75" : "text-muted-foreground"}`}>{message.time}</p>
              </div>
            </li>)}
          </ol>
          <form onSubmit={sendPreviewMessage} className="border-t pt-3">
            <label htmlFor={`message-draft-${role}`} className="sr-only">Write a sample message</label>
            <div className="flex items-end gap-2"><textarea id={`message-draft-${role}`} value={draft} onChange={(event) => setDraft(event.target.value)} rows={2} placeholder="Write a message preview" className="min-h-11 flex-1 resize-y rounded-md border bg-background px-3 py-2.5 text-sm leading-relaxed placeholder:text-muted-foreground" /><button type="submit" disabled={!draft.trim()} aria-label="Add local message preview" className={buttonStyles({ size: "md", className: "px-3" })}><Send className="size-4" aria-hidden="true" /><span className="sr-only sm:not-sr-only">Preview</span></button></div>
            <p role="status" className="mt-2 text-[11px] text-muted-foreground">Message preview only - not sent.</p>
          </form>
        </div> : <p className="p-5 text-sm text-muted-foreground">Choose a sample conversation.</p>}
      </div>
    </section>
  );
}
