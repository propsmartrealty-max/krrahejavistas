'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Bot } from 'lucide-react';
import { submitLead } from '@/app/actions/submit-lead';

type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  provider?: string;
  actions?: { label: string; href: string }[];
};

export default function AiChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Hello. I am the K Raheja Corp Vistas AI Concierge (powered by Gemini). Ask me about pricing, floor plans, MahaRERA, location, or say "book visit" to schedule a private preview.'
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  // CRM Lead Capture State
  const [captureStep, setCaptureStep] = useState<'idle' | 'name' | 'phone' | 'email' | 'submitted'>('idle');
  const [leadData, setLeadData] = useState({ name: '', phone: '', email: '', configuration: 'Undecided' });

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userInput = input.trim();
    const userMessage: Message = { id: Date.now().toString(), role: 'user', content: userInput };
    const nextHistory = [...messages, userMessage];
    setMessages(nextHistory);
    setInput('');
    setIsTyping(true);

    let aiResponse = "";
    let aiProvider: string | undefined;
    let aiActions: { label: string; href: string }[] | undefined;

    // CRM Lead Capture Flow
    if (captureStep === 'name') {
      setLeadData(prev => ({ ...prev, name: userInput }));
      aiResponse = `Thanks, ${userInput}. What is the best phone number to reach you at?`;
      setCaptureStep('phone');
    } 
    else if (captureStep === 'phone') {
      const digits = userInput.replace(/\D/g, '');
      if (digits.length < 10) {
        aiResponse = "Please provide a valid 10-digit phone number so our sales advisor can reach you.";
      } else {
        setLeadData(prev => ({ ...prev, phone: digits.slice(-10) }));
        aiResponse = "Perfect. And finally, your email address so I can send you the brochure?";
        setCaptureStep('email');
      }
    } 
    else if (captureStep === 'email') {
      const finalData = { ...leadData, email: userInput };
      setLeadData(finalData);
      setCaptureStep('submitted');
      
      // FIRE LEAD SUBMISSION ACTION
      const result = await submitLead(finalData);
      
      if (result.success) {
        aiResponse = `Registration successful! An executive will contact you shortly. Reference ID: ${result.leadId || 'KRV-VIP'}`;
      } else {
        aiResponse = result.message || "Apologies, there was an error submitting your details. Please try again or call +91 77440 09295.";
        setCaptureStep('idle');
      }
    } 
    // General Conversational Flow & Cross-AI Concierge Gateway
    else {
      const lowerInput = userInput.toLowerCase();
      
      if (lowerInput.includes('visit') || lowerInput.includes('book') || lowerInput.includes('callback') || lowerInput.includes('brochure')) {
        aiResponse = "I can certainly help you with that! To ensure you get the best executive assistance, could you please share your full name?";
        setCaptureStep('name');
        if (lowerInput.includes('3 bhk') || lowerInput.includes('3bhk')) {
          setLeadData(prev => ({ ...prev, configuration: '3 BHK' }));
        } else if (lowerInput.includes('2 bhk') || lowerInput.includes('2bhk')) {
          setLeadData(prev => ({ ...prev, configuration: '2 BHK' }));
        } else if (lowerInput.includes('4 bhk') || lowerInput.includes('4bhk') || lowerInput.includes('duplex')) {
          setLeadData(prev => ({ ...prev, configuration: '4 BHK' }));
        }
      } else {
        try {
          const res = await fetch('/api/ai-concierge', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              query: userInput,
              messages: nextHistory.slice(-8).map(m => ({ role: m.role, content: m.content })),
            }),
          });
          if (res.ok) {
            const data = await res.json();
            if (data?.reply) {
              aiResponse = data.reply;
              aiProvider = data.provider;
              aiActions = Array.isArray(data.suggestedActions) ? data.suggestedActions : undefined;
            }
          }
        } catch {
          // Graceful local fallback below
        }

        if (!aiResponse) {
          if (lowerInput.includes('location')) {
            aiResponse = "We are located at Baner Annexe, Mahalunge, just 4.5 km from Hinjewadi Phase 1 IT Park. Would you like to schedule a site visit?";
          } else if (lowerInput.includes('amenities')) {
            aiResponse = "The property features 75% open landscaped spaces, twin clubhouses, and a temperature-controlled pool. Should I arrange a callback for more details?";
          } else {
            aiResponse = "K Raheja Corp Vistas Mahalunge offers 2, 3 & 4 BHK deck residences starting from ₹93 Lakh* (MahaRERA: PR1260002501530). Would you like to book a private preview?";
          }
        }
      }
    }

    setMessages(prev => [
      ...prev,
      { id: Date.now().toString(), role: 'assistant', content: aiResponse, provider: aiProvider, actions: aiActions }
    ]);
    setIsTyping(false);
  };

  return (
    <>
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 p-4 rounded-full bg-[var(--color-luxury-gold)] text-[var(--color-luxury-charcoal)] shadow-2xl ${isOpen ? 'hidden' : 'block'}`}
      >
        <MessageSquare className="w-6 h-6" />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 w-[350px] sm:w-[400px] h-[550px] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col border border-gray-100"
          >
            {/* Header */}
            <div className="bg-[var(--color-luxury-charcoal)] p-4 flex justify-between items-center text-white shadow-md z-10">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-[var(--color-luxury-gold)] rounded-full text-[var(--color-luxury-charcoal)]">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif text-[var(--color-luxury-pearl)] font-medium tracking-wide">Vistas Concierge AI</h3>
                  <span className="text-[10px] uppercase tracking-wider text-[var(--color-luxury-gold)] flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span> Online
                  </span>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/70 hover:text-white transition-colors p-1 hover:bg-white/10 rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 p-4 overflow-y-auto bg-[#fafafa] flex flex-col gap-4">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                  <div className={`max-w-[85%] p-3.5 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-[var(--color-luxury-charcoal)] text-[var(--color-luxury-pearl)] rounded-br-sm shadow-md' 
                      : 'bg-white border border-gray-100 text-gray-700 shadow-sm rounded-bl-sm'
                  }`}>
                    {msg.content}
                  </div>
                  {msg.role === 'assistant' && msg.actions && msg.actions.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-1.5 max-w-[85%]">
                      {msg.actions.map((action, idx) => (
                        <a
                          key={idx}
                          href={action.href}
                          className="text-[11px] px-2.5 py-1 rounded-full border border-[var(--color-luxury-gold)]/50 text-[var(--color-luxury-charcoal)] bg-[var(--color-luxury-gold)]/10 hover:bg-[var(--color-luxury-gold)] transition-colors font-medium"
                        >
                          {action.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white border border-gray-100 p-4 rounded-2xl rounded-bl-sm shadow-sm flex gap-1.5">
                    <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.8 }} className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                    <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: 0.2 }} className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                    <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: 0.4 }} className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t border-gray-100 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.02)]">
              <div className="flex items-center gap-2 bg-gray-50 rounded-full p-1.5 pl-5 border border-gray-200 focus-within:border-[var(--color-luxury-gold)] focus-within:ring-1 focus-within:ring-[var(--color-luxury-gold)] transition-all">
                <input 
                  type={captureStep === 'phone' ? 'tel' : captureStep === 'email' ? 'email' : 'text'} 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder={
                    captureStep === 'name' ? 'Enter your name...' :
                    captureStep === 'phone' ? 'Enter your phone number...' :
                    captureStep === 'email' ? 'Enter your email...' :
                    'Ask about pricing or visit...'
                  }
                  className="flex-1 bg-transparent text-sm focus:outline-none text-[var(--color-luxury-charcoal)] placeholder-gray-400"
                  disabled={captureStep === 'submitted'}
                />
                <button 
                  onClick={handleSend}
                  disabled={!input.trim() || captureStep === 'submitted'}
                  className="p-2.5 bg-[var(--color-luxury-gold)] text-[var(--color-luxury-charcoal)] rounded-full disabled:opacity-50 hover:bg-[var(--color-luxury-charcoal)] hover:text-[var(--color-luxury-gold)] transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
