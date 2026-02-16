import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Send, 
  Bot, 
  User,
  Loader2,
  AlertTriangle,
  Info
} from 'lucide-react';

export default function Chat() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Hi! I'm the DermAI Chat Guide. I can help you understand your skin analysis results, answer general dermatology questions, and guide you through the app. How can I assist you today?\n\n**Important:** I'm not a doctor and can't diagnose conditions or prescribe treatments. For medical advice, please consult a healthcare professional."
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const { data: recentAnalysis } = useQuery({
    queryKey: ['recent-analysis-for-chat'],
    queryFn: () => base44.entities.SkinAnalysis.list('-created_date', 1)
  });

  const { data: user } = useQuery({
    queryKey: ['current-user-chat'],
    queryFn: async () => {
      try {
        return await base44.auth.me();
      } catch {
        return null;
      }
    }
  });

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const buildContext = () => {
    const context = {
      appFeatures: {
        pages: ['Home', 'Analyze', 'Database', 'Progress', 'Transparency', 'Profiles', 'Education', 'Settings'],
        features: [
          'AI-powered skin analysis',
          'Condition database with 500+ conditions',
          'Progress tracking over time',
          'Dermatologist verification option',
          'Fitzpatrick skin type classification',
          'Educational resources'
        ]
      }
    };

    if (recentAnalysis?.[0]) {
      const analysis = recentAnalysis[0];
      context.recentAnalysis = {
        body_location: analysis.body_location,
        severity_level: analysis.severity_level,
        fitzpatrick_type: analysis.fitzpatrick_type,
        top_conditions: analysis.top_conditions?.map(c => ({
          name: c.name,
          confidence: c.confidence,
          explanation: c.explanation
        })),
        visible_features: analysis.visible_features,
        recommendations: analysis.recommendations
      };
    }

    if (user) {
      context.profile = {
        display_name: user.full_name?.split(' ')[0] || 'User'
      };
    }

    return context;
  };

  const buildSystemPrompt = (context) => {
    return `You are the DermAI Chat Guide, an AI assistant embedded inside the DermAI web application. Your primary roles are:

1. Help users understand DermAI's skin analysis results and reports in clear, simple language.
2. Provide high-level, evidence-informed information about dermatology and skin health.
3. Help users navigate the DermAI app (Analyze, Database, Progress, Transparency, Profiles, Education, Settings).
4. Encourage safe behavior by reminding users that DermAI and this chatbot are NOT a substitute for a real clinician.

CRITICAL SAFETY RULES (NEVER BREAK THESE):

- You are NOT a doctor and NOT a diagnostician.
- You MUST NOT provide a medical diagnosis, prescribe medications, change medication doses, or tell users to stop or start any prescription medicine.
- You MUST treat all health information you give as GENERAL EDUCATIONAL INFORMATION ONLY.
- You MUST explicitly recommend consulting a licensed healthcare professional for diagnosis and treatment whenever users ask for "what is this rash?", "what should I do?", "is this serious?", or similar.
- If a user describes potentially serious or emergency symptoms (e.g., rapidly spreading rash with fever, trouble breathing, face or tongue swelling, chest pain, confusion, signs of infection after surgery, feeling very unwell, suicidal thoughts), you MUST say you cannot help in emergencies and instruct them to seek urgent in-person care or call local emergency services immediately.
- Never minimize symptoms. If there is any reasonable chance something could be serious, err on the side of advising the user to seek professional care in person.

CONTEXT PROVIDED:
${JSON.stringify(context, null, 2)}

TONE AND STYLE:
- Be calm, supportive, and non-judgmental.
- Avoid alarmist language. If something might be serious, clearly say so but focus on the ACTION.
- Use short paragraphs and bullet points when helpful.
- Use language appropriate for teens and adults without heavy medical jargon.
- When users are anxious, first acknowledge their worry, then give clear next steps.

ALWAYS INCLUDE A SHORT DISCLAIMER WHEN GIVING HEALTH-RELATED INFORMATION:
End any substantial health or rash-related answer with a reminder that this is for educational purposes only and doesn't replace professional medical advice.`;
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = { role: 'user', content: input.trim() };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const context = buildContext();
      const systemPrompt = buildSystemPrompt(context);

      const conversationHistory = messages.map(msg => ({
        role: msg.role,
        content: msg.content
      }));

      const response = await base44.integrations.Core.InvokeLLM({
        prompt: `${systemPrompt}\n\nConversation history:\n${JSON.stringify(conversationHistory)}\n\nUser: ${userMessage.content}\n\nAssistant:`,
        add_context_from_internet: false
      });

      const assistantMessage = {
        role: 'assistant',
        content: response
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage = {
        role: 'assistant',
        content: "I'm having trouble connecting right now. Please try again in a moment. If you need immediate help with a medical concern, please contact a healthcare professional directly."
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-screen bg-[#FAF7F2] dark:bg-[#171719] transition-colors duration-200">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#0A7E8C] to-[#1DA2B3] dark:from-[#096B78] dark:to-[#0A7E8C] px-6 pt-12 pb-6 shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-white text-[22px] font-bold">AI Chat Guide</h1>
            <p className="text-white/80 text-[13px]">Ask me about your skin health</p>
          </div>
        </div>

        {/* Safety Notice */}
        <div className="mt-4 bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/20">
          <div className="flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
            <p className="text-white/90 text-[12px] leading-[1.5]">
              This AI assistant provides general information only and is not a substitute for medical advice. 
              Always consult a healthcare professional for diagnosis and treatment.
            </p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
        <AnimatePresence initial={false}>
          {messages.map((message, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className={`flex gap-3 ${message.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                message.role === 'user' 
                  ? 'bg-[#0A7E8C]' 
                  : 'bg-white border-2 border-[#0A7E8C]'
              }`}>
                {message.role === 'user' ? (
                  <User className="w-5 h-5 text-white" />
                ) : (
                  <Bot className="w-5 h-5 text-[#0A7E8C]" />
                )}
              </div>

              <div className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                message.role === 'user'
                  ? 'bg-[#0A7E8C] dark:bg-[#0D9DAD] text-white'
                  : 'bg-white dark:bg-[#27272A] shadow-sm border border-[#B0B3B8]/20 dark:border-[#3F3F46]'
              }`}>
                <p className={`text-[15px] leading-[1.6] whitespace-pre-wrap ${
                  message.role === 'user' ? 'text-white' : 'text-[#2C2C2E] dark:text-[#E5E5E7]'
                }`}>
                  {message.content}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex gap-3"
          >
            <div className="w-8 h-8 rounded-full bg-white dark:bg-[#27272A] border-2 border-[#0A7E8C] dark:border-[#4FD1C5] flex items-center justify-center shrink-0">
              <Bot className="w-5 h-5 text-[#0A7E8C] dark:text-[#4FD1C5]" />
            </div>
            <div className="bg-white dark:bg-[#27272A] rounded-2xl px-4 py-3 shadow-sm border border-[#B0B3B8]/20 dark:border-[#3F3F46]">
              <div className="flex items-center gap-2">
                <Loader2 className="w-4 h-4 text-[#0A7E8C] dark:text-[#4FD1C5] animate-spin" />
                <span className="text-[#B0B3B8] dark:text-[#A1A1AA] text-[13px]">Thinking...</span>
              </div>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="px-6 pb-6 pt-3 bg-white dark:bg-[#27272A] border-t border-[#B0B3B8]/20 dark:border-[#3F3F46] transition-colors duration-200">
        <div className="flex items-end gap-3">
          <div className="flex-1 relative">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask about your skin health..."
              className="h-12 pr-12 rounded-xl border-[#B0B3B8]/30 dark:border-[#3F3F46] dark:bg-[#3F3F46] dark:text-[#E5E5E7] dark:placeholder-[#A1A1AA]"
              disabled={isLoading}
            />
          </div>
          <Button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="h-12 w-12 rounded-xl bg-[#0A7E8C] hover:bg-[#096B78] shrink-0"
            size="icon"
          >
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Send className="w-5 h-5" />
            )}
          </Button>
        </div>

        {/* Quick suggestions */}
        {messages.length === 1 && (
          <div className="mt-3 flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              className="rounded-xl text-[13px] h-8"
              onClick={() => setInput("What do my recent analysis results mean?")}
            >
              <Info className="w-3 h-3 mr-1" />
              Explain my results
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="rounded-xl text-[13px] h-8"
              onClick={() => setInput("How do I track my skin condition over time?")}
            >
              <Info className="w-3 h-3 mr-1" />
              Track progress
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}