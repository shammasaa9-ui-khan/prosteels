/* eslint-disable react-hooks/purity */
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  MessageCircle,
  Phone,
  RotateCcw,
  Send,
  X,
} from "lucide-react";

import { chatbotData } from "@/Data/chatbot.data";

type Message = {
  id: number;
  sender: "bot" | "user";
  text: string;
};

function getBotResponse(message: string): string {
  const text = message.toLowerCase().trim();

  // Greeting
  if (
    text.includes("hello") ||
    text.includes("hi") ||
    text.includes("hey") ||
    text.includes("hai")
  ) {
    return chatbotData.welcomeMessage;
  }

  // Products
  if (
    text.includes("product") ||
    text.includes("products") ||
    text.includes("what do you sell") ||
    text.includes("materials") ||
    text.includes("material")
  ) {
    return chatbotData.responses.products;
  }

  // TMT
  if (
    text.includes("tmt") ||
    text.includes("tmt bar") ||
    text.includes("tmt bars")
  ) {
    return chatbotData.responses.tmt;
  }

  // Pipes
  if (
    text.includes("pipe") ||
    text.includes("pipes") ||
    text.includes("steel pipe") ||
    text.includes("steel pipes")
  ) {
    return chatbotData.responses.pipes;
  }

  // Structural steel
  if (
    text.includes("structural") ||
    text.includes("structural steel")
  ) {
    return chatbotData.responses.structural;
  }

  // Roofing
  if (
    text.includes("roof") ||
    text.includes("roofing") ||
    text.includes("roofing sheet") ||
    text.includes("roofing sheets") ||
    text.includes("sheet") ||
    text.includes("sheets")
  ) {
    return chatbotData.responses.roofing;
  }

  // Quote / Price
  if (
    text.includes("quote") ||
    text.includes("quotation") ||
    text.includes("price") ||
    text.includes("prices") ||
    text.includes("rate") ||
    text.includes("rates") ||
    text.includes("cost")
  ) {
    return chatbotData.responses.quote;
  }

  // Delivery
  if (
    text.includes("delivery") ||
    text.includes("deliver") ||
    text.includes("transport")
  ) {
    return chatbotData.responses.delivery;
  }

  // Branch / Location
  if (
    text.includes("branch") ||
    text.includes("branches") ||
    text.includes("location") ||
    text.includes("locations") ||
    text.includes("where are you") ||
    text.includes("where is")
  ) {
    return chatbotData.responses.branches;
  }

  // Contact
  if (
    text.includes("contact") ||
    text.includes("phone") ||
    text.includes("call") ||
    text.includes("whatsapp") ||
    text.includes("number")
  ) {
    return chatbotData.responses.contact;
  }

  // Default
  return chatbotData.responses.default;
}

export default function ProsteelsChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      sender: "bot",
      text: chatbotData.welcomeMessage,
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // AUTO SCROLL
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  // SEND MESSAGE
  const sendMessage = (messageText?: string) => {
    const text = (messageText ?? input).trim();

    if (!text) return;

    const userMessage: Message = {
      id: Date.now(),
      sender: "user",
      text,
    };

    setMessages((previous) => [
      ...previous,
      userMessage,
    ]);

    setInput("");

    setTimeout(() => {
      const response = getBotResponse(text);

      const botMessage: Message = {
        id: Date.now() + 1,
        sender: "bot",
        text: response,
      };

      setMessages((previous) => [
        ...previous,
        botMessage,
      ]);
    }, 450);
  };

  // RESET CHAT
  const resetChat = () => {
    setMessages([
      {
        id: Date.now(),
        sender: "bot",
        text: chatbotData.welcomeMessage,
      },
    ]);

    setInput("");
  };

  return (
    <>
      {/* =========================================
          FLOATING CHAT BUTTON
      ========================================= */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open Prosteels Assistant"
          className="
            fixed
            bottom-20
            right-8
            z-[9999]
            flex
            h-[62px]
            w-[62px]
            items-center
            justify-center
            overflow-hidden
            rounded-full
            bg-transparent
            p-0
            shadow-none
            outline-none
            transition-all
            duration-300
            hover:scale-105
          "
        >
          <div
            className="
              relative
              h-full
              w-full
              overflow-hidden
              rounded-full
            "
          >
            <Image
              src="/images/msg1.webp"
              alt="Prosteels Assistant"
              fill
              priority
              sizes="62px"
              className="
                scale-[1.1]
                object-cover
              "
            />
          </div>
        </button>
      )}

      {/* =========================================
          CHAT WINDOW
      ========================================= */}
     {isOpen && (
  <div
    className="
      fixed
      bottom-12
      right-5
      z-[999999]
      flex
      h-[650px]
      w-[390px]
      max-w-[calc(100vw-24px)]
      flex-col
      overflow-hidden
      rounded-[24px]
      border
      border-[#dfe3df]
      bg-white
      shadow-[0_25px_80px_rgba(0,0,0,0.22)]
    "
  >
          {/* =========================================
              HEADER
          ========================================= */}
          <div
            className="
              flex
              items-center
              justify-between
              bg-[#14252a]
              px-5
              py-4
              text-white
            "
          >
            <div className="flex items-center gap-3">
              {/* BOT LOGO */}
              <div
                className="
                  relative
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center
                  overflow-hidden
                  rounded-full
                  bg-white
                "
              >
                <div
                  className="
                    relative
                    h-full
                    w-full
                    overflow-hidden
                    rounded-full
                  "
                >
                  <Image
                    src="/images/msg1.webp"
                    alt="Prosteels"
                    fill
                    sizes="44px"
                    className="
                      scale-[1.1]
                      object-cover
                    "
                  />
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold">
                  {chatbotData.assistantName}
                </h3>

                <div className="mt-1 flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-green-400" />

                  <span className="text-[11px] text-white/65">
                    {chatbotData.status}
                  </span>
                </div>
              </div>
            </div>

            {/* HEADER BUTTONS */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={resetChat}
                title="Reset chat"
                aria-label="Reset chat"
                className="
                  rounded-xl
                  p-2
                  text-white/80
                  transition
                  hover:bg-white/10
                  hover:text-white
                "
              >
                <RotateCcw size={17} />
              </button>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Close chatbot"
                aria-label="Close chatbot"
                className="
                  rounded-xl
                  p-2
                  text-white/80
                  transition
                  hover:bg-white/10
                  hover:text-white
                "
              >
                <X size={19} />
              </button>
            </div>
          </div>

          {/* =========================================
              CHAT AREA
          ========================================= */}
          <div
            className="
              flex-1
              overflow-y-auto
              bg-[#f6f7f5]
              px-4
              py-5
            "
          >
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${
                    message.sender === "user"
                      ? "justify-end"
                      : "justify-start"
                  }`}
                >
                  {/* BOT AVATAR */}
                  {message.sender === "bot" && (
                    <div
                      className="
                        mr-2
                        mt-1
                        flex
                        h-7
                        w-7
                        shrink-0
                        items-center
                        justify-center
                        overflow-hidden
                        rounded-full
                        bg-white
                      "
                    >
                      <div
                        className="
                          relative
                          h-full
                          w-full
                          overflow-hidden
                          rounded-full
                        "
                      >
                        <Image
                          src="/images/msg1.webp"
                          alt="Bot"
                          fill
                          sizes="28px"
                          className="
                            scale-[1.1]
                            object-cover
                          "
                        />
                      </div>
                    </div>
                  )}

                  {/* MESSAGE */}
                  <div
                    className={`
                      max-w-[78%]
                      px-4
                      py-3
                      text-[13px]
                      leading-5

                      ${
                        message.sender === "user"
                          ? `
                            rounded-[18px]
                            rounded-br-[5px]
                            bg-[#14252a]
                            text-white
                          `
                          : `
                            rounded-[18px]
                            rounded-bl-[5px]
                            border
                            border-[#e7e9e6]
                            bg-white
                            text-[#374347]
                            shadow-sm
                          `
                      }
                    `}
                  >
                    {message.text}
                  </div>
                </div>
              ))}

              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* =========================================
              SUGGESTIONS
          ========================================= */}
          <div
            className="
              border-t
              border-[#eceeeb]
              bg-white
              px-3
              pt-3
            "
          >
            <div
              className="
                flex
                gap-2
                overflow-x-auto
                pb-3
                scrollbar-hide
              "
            >
              {chatbotData.suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => sendMessage(suggestion)}
                  className="
                    shrink-0
                    rounded-full
                    border
                    border-[#dfe3df]
                    bg-white
                    px-3
                    py-2
                    text-[11px]
                    font-medium
                    text-[#39474a]
                    transition
                    hover:border-[#14252a]
                    hover:bg-[#14252a]
                    hover:text-white
                  "
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>

          {/* =========================================
              QUICK QUESTIONS
          ========================================= */}
          {messages.length === 1 && (
            <div className="bg-white px-4 pb-3">
              <p
                className="
                  mb-2
                  text-[10px]
                  font-semibold
                  uppercase
                  tracking-[0.14em]
                  text-[#9aa3a0]
                "
              >
                Quick Questions
              </p>

              <div className="grid grid-cols-2 gap-2">
                {chatbotData.quickQuestions.map((question) => (
                  <button
                    key={question}
                    type="button"
                    onClick={() => sendMessage(question)}
                    className="
                      rounded-xl
                      border
                      border-[#edf0ed]
                      bg-[#f8f9f7]
                      px-3
                      py-2.5
                      text-left
                      text-[11px]
                      leading-4
                      text-[#566164]
                      transition
                      hover:bg-[#f0f2ef]
                    "
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* =========================================
              INPUT
          ========================================= */}
          <div
            className="
              border-t
              border-[#e8ebe8]
              bg-white
              p-3
            "
          >
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(event) =>
                  setInput(event.target.value)
                }
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    sendMessage();
                  }
                }}
                placeholder="Ask about products..."
                className="
                  h-11
                  flex-1
                  rounded-xl
                  border
                  border-[#dfe3df]
                  bg-[#f8f9f7]
                  px-4
                  text-[13px]
                  text-[#263438]
                  outline-none
                  placeholder:text-[#9ba3a1]
                  focus:border-[#14252a]
                "
              />

              <button
                type="button"
                onClick={() => sendMessage()}
                aria-label="Send message"
                className="
                  flex
                  h-11
                  w-11
                  shrink-0
                  items-center
                  justify-center
                  rounded-xl
                  bg-[#14252a]
                  text-white
                  transition
                  hover:bg-[#0d1b1f]
                "
              >
                <Send size={16} />
              </button>
            </div>

            {/* CONTACT BUTTONS */}
            <div className="mt-2 flex gap-2">
              <a
                href={`tel:${chatbotData.contact.phone}`}
                className="
                  flex
                  flex-1
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  border
                  border-[#dfe3df]
                  py-2
                  text-[11px]
                  font-medium
                  text-[#3d494c]
                  transition
                  hover:bg-[#f7f8f6]
                "
              >
                <Phone size={13} />
                Call Prosteels
              </a>

              <a
                href={`https://wa.me/${chatbotData.contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  flex
                  flex-1
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  bg-[#168b52]
                  py-2
                  text-[11px]
                  font-medium
                  text-white
                  transition
                  hover:bg-[#117744]
                "
              >
                <MessageCircle size={14} />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}