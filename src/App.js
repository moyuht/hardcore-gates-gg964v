import React, { useState, useEffect, useRef } from "react";

// ==========================================
// 1. نظام الحماية من الأعطال
// ==========================================
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div
          dir="rtl"
          style={{
            padding: "20px",
            backgroundColor: "#450a0a",
            color: "white",
            minHeight: "100vh",
          }}
        >
          <h2>حدث خطأ غير متوقع</h2>
          <pre
            style={{
              direction: "ltr",
              textAlign: "left",
              marginTop: "10px",
              fontSize: "12px",
            }}
          >
            {this.state.error?.toString()}
          </pre>
        </div>
      );
    }
    return this.props.children;
  }
}

// ==========================================
// 2. الأيقونات (Inline SVGs)
// ==========================================
const BrainIcon = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z" />
    <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z" />
  </svg>
);
const BotIcon = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M12 8V4H8" />
    <rect width="16" height="12" x="4" y="8" rx="2" />
    <path d="M2 14h2" />
    <path d="M20 14h2" />
    <path d="M15 13v2" />
    <path d="M9 13v2" />
  </svg>
);
const SendIcon = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="m22 2-7 20-4-9-9-4Z" />
    <path d="M22 2 11 13" />
  </svg>
);
const HeartPulseIcon = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    <path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" />
  </svg>
);
const MessageWarningIcon = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
    <path d="M12 8v4" />
    <path d="M12 16h.01" />
  </svg>
);
const ActivityIcon = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
  </svg>
);
const CompassIcon = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="12" cy="12" r="10" />
    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
  </svg>
);
const AlertCircleIcon = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="12" cy="12" r="10" />
    <line x1="12" x2="12" y1="8" y2="12" />
    <line x1="12" x2="12.01" y1="16" y2="16" />
  </svg>
);

// ==========================================
// 3. محرك الذكاء الاصطناعي الحقيقي (Gemini API Integration)
// ==========================================
const callRealAI = async (systemPrompt, userText) => {
  // تم حقن مفتاحك السري هنا بنجاح
  const apiKey = "AIzaSyD9E0uafYIDMKsnyRA9IPsThk_upS6BWEw";

  // استخدام نموذج gemini-1.5-pro الأذكى والأعمق للتحليل النفسي
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent?key=${apiKey}`;

  const payload = {
    contents: [{ parts: [{ text: userText }] }],
    systemInstruction: { parts: [{ text: systemPrompt }] },
  };

  let delay = 1000;
  for (let i = 0; i < 3; i++) {
    // إعادة المحاولة في حال الضغط
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (data.candidates && data.candidates[0].content.parts[0].text) {
        return data.candidates[0].content.parts[0].text;
      }
    } catch (e) {
      await new Promise((r) => setTimeout(r, delay));
      delay *= 2;
    }
  }
  return "عذراً، الخادم يواجه ضغطاً حالياً. يرجى المحاولة بعد قليل.";
};

// ==========================================
// 4. المكونات الفرعية (Views)
// ==========================================

// --- الشات بوت النفسي ---
const TherapistChat = () => {
  const [messages, setMessages] = useState([
    {
      role: "ai",
      text: 'أهلاً بك. أنا "ملاذ"، معالجك النفسي المدعوم بالذكاء الاصطناعي. هذه مساحة آمنة تماماً للحديث. ماذا يثقل كاهلك اليوم؟',
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;
    const userMsg = input;
    setMessages((prev) => [...prev, { role: "user", text: userMsg }]);
    setInput("");
    setIsTyping(true);

    const systemPrompt = `أنت طبيب ومعالج نفسي ذكي وعميق اسمك "ملاذ". تتحدث العربية بتعاطف، هدوء، واحترافية. 
    استمع لمشكلة المستخدم، حلل مشاعره بلطف، ولا تصدر أحكاماً. 
    في نهاية ردك، اطرح سؤالاً واحداً عميقاً يجعله يفكر في جذور مشاعره.
    اجعل ردودك قصيرة ودافئة، فقرة أو فقرتين كحد أقصى، لتشبه محادثة حقيقية وليست مقالة.`;

    const conversationHistory = messages
      .map((m) => `${m.role === "ai" ? "ملاذ" : "المريض"}: ${m.text}`)
      .join("\n");
    const fullPrompt = `تاريخ المحادثة:\n${conversationHistory}\n\nالمريض: ${userMsg}`;

    const reply = await callRealAI(systemPrompt, fullPrompt);

    setMessages((prev) => [...prev, { role: "ai", text: reply }]);
    setIsTyping(false);
  };

  return (
    <div className="flex flex-col h-[75vh] bg-slate-900 rounded-3xl border border-slate-800 overflow-hidden shadow-2xl animate-in fade-in">
      <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center gap-3">
        <BotIcon className="w-8 h-8 text-teal-500" />
        <div>
          <h3 className="font-bold text-slate-100">المعالج الذكي ملاذ</h3>
          <p className="text-xs text-teal-500 animate-pulse">
            متصل - يحلل باستخدام AI
          </p>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${
              msg.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`p-4 rounded-2xl max-w-[85%] text-sm leading-relaxed ${
                msg.role === "user"
                  ? "bg-teal-900 text-teal-50 rounded-tl-sm shadow-md"
                  : "bg-slate-800 text-slate-200 rounded-tr-sm shadow-md"
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-slate-800 p-4 rounded-2xl rounded-tr-sm flex gap-1.5 h-12 items-center shadow-md">
              <div className="w-2 h-2 bg-teal-500 rounded-full animate-bounce"></div>
              <div
                className="w-2 h-2 bg-teal-500 rounded-full animate-bounce"
                style={{ animationDelay: "0.1s" }}
              ></div>
              <div
                className="w-2 h-2 bg-teal-500 rounded-full animate-bounce"
                style={{ animationDelay: "0.2s" }}
              ></div>
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>
      <div className="p-3 bg-slate-950 border-t border-slate-800 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && handleSend()}
          placeholder="تحدث معي هنا بكل حرية..."
          className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-teal-500 transition-colors"
        />
        <button
          onClick={handleSend}
          disabled={isTyping || !input.trim()}
          className="bg-teal-700 hover:bg-teal-600 disabled:opacity-50 disabled:cursor-not-allowed text-white p-3 rounded-xl transition-colors"
        >
          <SendIcon className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

// --- محلل المحادثات القوي ---
const ChatAnalyzer = () => {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!text) return;
    setLoading(true);

    const systemPrompt = `أنت خبير في علم النفس السلوكي، لغة الجسد النصية، وتحليل العلاقات المعقدة. 
    سيقوم المستخدم بلصق محادثة (شات) بينه وبين شخص آخر. 
    قم بتحليل المحادثة بدقة واستخرج الآتي بتنسيق نقاط واضحة ومباشرة:
    1. 🔍 ديناميكية القوة: من يسيطر على المحادثة ومن يتراجع ولماذا؟
    2. 🚩 علامات التلاعب العاطفي: هل يوجد تلاعب، تصغير للشأن (Gaslighting)، أو لعب دور الضحية؟
    3. 💔 النوايا الخفية: ماذا يقولون حقاً بين السطور؟
    4. 💡 نصيحة استراتيجية للرد: كيف يتصرف المستخدم بحكمة وبدون انفعال ليعيد التوازن.
    تحدث بلغة قوية، دقيقة، واحترافية.`;

    const reply = await callRealAI(systemPrompt, text);
    setResult(reply);
    setLoading(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="bg-gradient-to-br from-indigo-900/40 to-slate-900 p-6 rounded-3xl border border-indigo-900/50 shadow-lg">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-indigo-500/20 rounded-lg">
            <MessageWarningIcon className="w-6 h-6 text-indigo-400" />
          </div>
          <h2 className="text-xl font-bold text-white">
            محلل المحادثات (كشف النوايا)
          </h2>
        </div>
        <p className="text-slate-400 text-sm mb-4 leading-relaxed">
          انسخ والصق محادثة واتساب هنا. سيقوم "ملاذ" بغوص عميق لتحليل ما بين
          السطور وكشف ديناميكية القوة والتلاعب الخفي.
        </p>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="هي: ليش ما بترد بسرعة؟&#10;هو: كنت مشغول شو المشكلة؟&#10;هي: انت دايماً هيك بتهملني&#10;هو: انتي بتخلقي نكد من لا شيء..."
          className="w-full h-40 bg-slate-950/80 border border-slate-700 rounded-xl p-4 text-slate-300 text-sm focus:outline-none focus:border-indigo-500 resize-none mb-4"
          dir="auto"
        ></textarea>

        <button
          onClick={handleAnalyze}
          disabled={loading || !text.trim()}
          className="w-full bg-indigo-700 hover:bg-indigo-600 disabled:opacity-50 text-white py-4 rounded-xl font-bold flex justify-center items-center gap-2 transition-all shadow-lg shadow-indigo-900/20"
        >
          {loading ? (
            <ActivityIcon className="animate-spin w-5 h-5" />
          ) : (
            "شَرِّح المحادثة الآن"
          )}
        </button>
      </div>

      {result && (
        <div className="bg-slate-900 p-6 rounded-3xl border border-indigo-900/50 animate-in slide-in-from-bottom-4 shadow-xl">
          <h3 className="text-indigo-400 font-bold mb-4 flex items-center gap-2">
            <BrainIcon className="w-5 h-5" /> التقرير النفسي للمحادثة
          </h3>
          <div className="text-slate-300 text-[15px] leading-loose whitespace-pre-wrap">
            {result}
          </div>
        </div>
      )}
    </div>
  );
};

// --- تحليل المشاعر السريع ---
const EmotionAnalyzer = () => {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!text) return;
    setLoading(true);

    const systemPrompt = `أنت طبيب نفسي خبير في علم النفس التحليلي. سيقوم المستخدم بكتابة موقف أو شعور غامض يمر به.
    قم بتحليله واكتب ردك على شكل نقاط:
    - الشعور الحقيقي: (ما هو الشعور الدفين خلف كلماته؟)
    - الجذر النفسي العميق: (من أين ينبع هذا الشعور غالباً؟)
    - تقنية التحرر: (نصيحة عملية فورية لتهدئة جهازه العصبي والتعامل مع الموقف).
    كن مختصراً وعميقاً جداً.`;

    const reply = await callRealAI(systemPrompt, text);
    setResult(reply);
    setLoading(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 shadow-lg">
        <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
          <HeartPulseIcon className="w-6 h-6 text-rose-500" /> تحليل المشاعر
        </h2>
        <p className="text-slate-400 text-sm mb-4">
          اكتب موقفاً أزعجك أو شعوراً معقداً لا تفهمه، وسنقوم بتفكيكه نفسياً.
        </p>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="أشعر بغضب شديد اليوم بدون سبب واضح، كل شيء يزعجني ولا أريد التحدث مع أحد..."
          className="w-full h-32 bg-slate-950 border border-slate-700 rounded-xl p-4 text-slate-300 text-sm focus:outline-none focus:border-rose-500 resize-none mb-4"
        ></textarea>
        <button
          onClick={handleAnalyze}
          disabled={loading || !text.trim()}
          className="w-full bg-rose-900 hover:bg-rose-800 disabled:opacity-50 text-white py-4 rounded-xl font-bold flex justify-center items-center gap-2 transition-all shadow-lg shadow-rose-900/20"
        >
          {loading ? (
            <ActivityIcon className="animate-spin w-5 h-5" />
          ) : (
            "اكتشف جذور الشعور"
          )}
        </button>
      </div>

      {result && (
        <div className="bg-slate-900 p-6 rounded-3xl border border-rose-900/50 animate-in slide-in-from-bottom-4 shadow-xl">
          <div className="text-slate-300 text-[15px] leading-loose whitespace-pre-wrap">
            {result}
          </div>
        </div>
      )}
    </div>
  );
};

// --- لوحة التحكم وتتبع المزاج ---
const Dashboard = ({ setView }) => {
  const [moodHistory, setMoodHistory] = useState([60, 40, 80, 50, 90, 30]);

  const recordMood = (val) => {
    const newHistory = [...moodHistory.slice(1), val];
    setMoodHistory(newHistory);
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="bg-amber-950/40 border border-amber-900/50 p-4 rounded-2xl flex items-start gap-3 shadow-sm">
        <AlertCircleIcon className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
        <p className="text-amber-200/80 text-xs leading-relaxed">
          <strong>إخلاء مسؤولية:</strong> هذا التطبيق يستخدم الذكاء الاصطناعي
          للمساعدة الذاتية وتحليل الأنماط. هو ليس بديلاً عن التشخيص الطبي أو
          العلاج النفسي الاحترافي الدقيق.
        </p>
      </div>

      <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 shadow-lg">
        <h3 className="text-white font-bold mb-4">كيف حالك اليوم؟</h3>
        <div className="flex justify-between gap-2 sm:gap-4 mb-6">
          <button
            onClick={() => recordMood(20)}
            className="flex-1 bg-slate-950 hover:bg-red-900/20 border border-slate-800 py-3 rounded-xl text-2xl transition-all shadow-sm"
          >
            ☹️
          </button>
          <button
            onClick={() => recordMood(50)}
            className="flex-1 bg-slate-950 hover:bg-amber-900/20 border border-slate-800 py-3 rounded-xl text-2xl transition-all shadow-sm"
          >
            😐
          </button>
          <button
            onClick={() => recordMood(90)}
            className="flex-1 bg-slate-950 hover:bg-emerald-900/20 border border-slate-800 py-3 rounded-xl text-2xl transition-all shadow-sm"
          >
            🙂
          </button>
        </div>

        <h4 className="text-slate-400 text-xs font-bold mb-3">
          تطور المزاج (آخر 6 مرات)
        </h4>
        <div className="flex items-end justify-between h-24 gap-2 bg-slate-950 p-4 rounded-xl border border-slate-800">
          {moodHistory.map((val, i) => (
            <div
              key={i}
              className="w-full bg-slate-800 rounded-t-sm flex flex-col justify-end items-center group relative"
            >
              <div
                className={`w-full rounded-t-md transition-all duration-500 ${
                  val < 40
                    ? "bg-red-500"
                    : val < 70
                    ? "bg-amber-500"
                    : "bg-emerald-500"
                }`}
                style={{ height: `${val}%` }}
              ></div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button
          onClick={() => setView("chatAnalyzer")}
          className="p-6 bg-gradient-to-bl from-indigo-900/40 to-slate-900 rounded-3xl border border-indigo-900/50 hover:border-indigo-500 text-right group transition-all shadow-lg"
        >
          <MessageWarningIcon className="w-8 h-8 text-indigo-400 mb-4 group-hover:scale-110 transition-transform" />
          <h4 className="text-white font-bold text-lg">محلل المحادثات</h4>
          <p className="text-slate-400 text-xs mt-2">
            اكتشف التلاعب والنوايا الخفية في محادثاتك.
          </p>
        </button>

        <button
          onClick={() => setView("chat")}
          className="p-6 bg-gradient-to-bl from-teal-900/40 to-slate-900 rounded-3xl border border-teal-900/50 hover:border-teal-500 text-right group transition-all shadow-lg"
        >
          <BotIcon className="w-8 h-8 text-teal-400 mb-4 group-hover:scale-110 transition-transform" />
          <h4 className="text-white font-bold text-lg">تحدث مع ملاذ</h4>
          <p className="text-slate-400 text-xs mt-2">
            معالجك الذكي جاهز للاستماع الآن بحيادية تامة.
          </p>
        </button>

        <button
          onClick={() => setView("emotion")}
          className="p-6 bg-gradient-to-bl from-rose-900/40 to-slate-900 rounded-3xl border border-rose-900/50 hover:border-rose-500 text-right group transition-all sm:col-span-3 lg:col-span-1 shadow-lg"
        >
          <HeartPulseIcon className="w-8 h-8 text-rose-400 mb-4 group-hover:scale-110 transition-transform" />
          <h4 className="text-white font-bold text-lg">تشريح المشاعر</h4>
          <p className="text-slate-400 text-xs mt-2">
            افهم جذور قلقك وتوترك فوراً.
          </p>
        </button>
      </div>
    </div>
  );
};

// ==========================================
// 5. التطبيق الرئيسي والهيكل
// ==========================================
function MainApp() {
  const [currentView, setCurrentView] = useState("dashboard");

  const navItems = [
    {
      id: "dashboard",
      icon: <CompassIcon className="w-5 h-5" />,
      label: "الرئيسية",
    },
    {
      id: "chatAnalyzer",
      icon: <MessageWarningIcon className="w-5 h-5" />,
      label: "تحليل الشات",
    },
    { id: "chat", icon: <BotIcon className="w-5 h-5" />, label: "ملاذ AI" },
    {
      id: "emotion",
      icon: <HeartPulseIcon className="w-5 h-5" />,
      label: "المشاعر",
    },
  ];

  const renderView = () => {
    switch (currentView) {
      case "dashboard":
        return <Dashboard setView={setCurrentView} />;
      case "chat":
        return <TherapistChat />;
      case "emotion":
        return <EmotionAnalyzer />;
      case "chatAnalyzer":
        return <ChatAnalyzer />;
      default:
        return <Dashboard setView={setCurrentView} />;
    }
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-slate-950 text-slate-300 font-sans flex flex-col md:flex-row selection:bg-teal-900/50"
    >
      <div className="hidden md:flex w-64 bg-slate-900 border-l border-slate-800 flex-col p-6 h-screen sticky top-0 shadow-2xl z-10">
        <div className="flex items-center gap-3 mb-10">
          <div className="p-2 bg-teal-500/10 rounded-xl shadow-inner">
            <BrainIcon className="w-8 h-8 text-teal-500" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white tracking-wide">
              ملاذ
            </h1>
            <p className="text-[10px] text-teal-500 font-mono tracking-widest uppercase">
              AI Powered Therapy
            </p>
          </div>
        </div>
        <nav className="flex-1 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all text-sm font-medium ${
                currentView === item.id
                  ? "bg-teal-900/30 text-teal-400 border border-teal-800/50 shadow-sm"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`}
            >
              {item.icon} {item.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="flex-1 p-4 sm:p-6 md:p-8 pb-24 md:pb-8 overflow-y-auto min-h-screen">
        <div className="max-w-3xl mx-auto">
          <div className="md:hidden flex items-center justify-between mb-6 bg-slate-900 p-4 rounded-2xl border border-slate-800 shadow-md">
            <div className="flex items-center gap-2">
              <BrainIcon className="w-7 h-7 text-teal-500" />
              <h1 className="text-xl font-bold text-white">ملاذ</h1>
            </div>
            <div className="text-[10px] text-teal-500 bg-teal-950/30 px-2 py-1 rounded-full border border-teal-900">
              AI Connected
            </div>
          </div>

          {renderView()}
        </div>
      </div>

      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-slate-950/90 backdrop-blur-lg border-t border-slate-800 p-2 flex justify-around z-50">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setCurrentView(item.id)}
            className={`flex flex-col items-center p-2 rounded-xl transition-all ${
              currentView === item.id
                ? "text-teal-400 scale-105"
                : "text-slate-500 hover:text-slate-300"
            }`}
          >
            <div
              className={`${
                currentView === item.id ? "bg-teal-900/20 p-1.5 rounded-lg" : ""
              }`}
            >
              {item.icon}
            </div>
            <span className="text-[10px] mt-1 font-medium">{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <MainApp />
    </ErrorBoundary>
  );
}
