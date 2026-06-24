import { useState } from "react";
import axios from "axios";
import Editor from "@monaco-editor/react";
import { Link, Routes, Route, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  MessageSquare,
  Map,
  Code,
  LogOut,
  Bell,
  Menu,
  X,
  Mic
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

// Mock Data for the chart
const data = [
  { name: 'Week 1', score: 45 },
  { name: 'Week 2', score: 55 },
  { name: 'Week 3', score: 68 },
  { name: 'Week 4', score: 75 },
  { name: 'Week 5', score: 85 },
];

const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: "Overview", path: "/dashboard", icon: LayoutDashboard },
    { name: "Resume Analyzer", path: "/dashboard/resume", icon: FileText },
    { name: "Mock Interviews", path: "/dashboard/interview", icon: MessageSquare },
    { name: "Spoken English", path: "/dashboard/spoken-english", icon: Mic },
    { name: "Skill Roadmap", path: "/dashboard/roadmap", icon: Map },
    { name: "Coding Practice", path: "/dashboard/coding", icon: Code },
  ];

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col font-sans text-slate-50 relative overflow-hidden">
      
      {/* Floating 3D Navigation Dock */}
      <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl dock-3d px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-cyan-500 flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.5)] border border-indigo-400/50">
            <LayoutDashboard className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 hidden sm:block">
            CareerForge 3D
          </span>
        </div>

        <nav className="flex items-center gap-1 sm:gap-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link 
                key={item.name} 
                to={item.path} 
                className={`relative p-3 rounded-xl transition-all duration-300 group ${isActive ? 'bg-indigo-500/20 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]' : 'hover:bg-slate-700/50'}`}
                title={item.name}
              >
                <item.icon className={`w-5 h-5 transition-colors ${isActive ? 'text-indigo-400' : 'text-slate-400 group-hover:text-slate-200'}`} />
                {isActive && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-indigo-400 rounded-full shadow-[0_0_8px_rgba(129,140,248,0.8)]"></span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-4 border-l border-slate-700/50 pl-4">
          <button className="relative p-2 rounded-xl hover:bg-slate-700/50 transition-colors">
            <Bell className="w-5 h-5 text-slate-400" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full shadow-[0_0_8px_rgba(244,63,94,0.8)]"></span>
          </button>
          <Link to="/" className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700/50 flex items-center justify-center text-slate-400 hover:text-white transition-colors btn-3d">
            <LogOut className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 mt-32 mb-12 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto">
        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="/resume" element={<ResumeAnalyzer />} />
          <Route path="/interview" element={<MockInterviews />} />
          <Route path="/roadmap" element={<SkillRoadmap />} />
          <Route path="/coding" element={<CodingPractice />} />
          <Route path="/spoken-english" element={<SpokenEnglish />} />
          <Route path="*" element={<div className="text-center mt-32 text-slate-400">Feature coming soon!</div>} />
        </Routes>
      </main>
    </div>
  );
};

// ... Overview Component ...
const Overview = () => {
  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card-3d p-6 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-400 mb-1">Current ATS Score</p>
              <h3 className="text-3xl font-bold text-white">85<span className="text-lg text-slate-500">/100</span></h3>
            </div>
            <div className="p-3 bg-indigo-500/10 rounded-lg text-indigo-400 btn-3d hover:translate-y-1 hover:shadow-none">
              <FileText className="w-6 h-6" />
            </div>
          </div>
          <p className="mt-4 text-sm text-emerald-400 flex items-center gap-1">
            ↑ 12% from last week
          </p>
        </div>

        <div className="card-3d p-6 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-400 mb-1">Interviews Practiced</p>
              <h3 className="text-3xl font-bold text-white">4</h3>
            </div>
            <div className="p-3 bg-cyan-500/10 rounded-lg text-cyan-400 btn-3d hover:translate-y-1 hover:shadow-none">
              <MessageSquare className="w-6 h-6" />
            </div>
          </div>
          <p className="mt-4 text-sm text-slate-400 flex items-center gap-1">
            2 scheduled this week
          </p>
        </div>

        <div className="card-3d p-6 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-400 mb-1">Problems Solved</p>
              <h3 className="text-3xl font-bold text-white">28</h3>
            </div>
            <div className="p-3 bg-purple-500/10 rounded-lg text-purple-400 btn-3d hover:translate-y-1 hover:shadow-none">
              <Code className="w-6 h-6" />
            </div>
          </div>
          <p className="mt-4 text-sm text-emerald-400 flex items-center gap-1">
            ↑ 5 this week
          </p>
        </div>
      </div>

      {/* Chart Section */}
      <div className="card-3d p-6">
        <h3 className="text-lg font-bold text-slate-200 mb-6">Placement Readiness Progress</h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
              <XAxis dataKey="name" stroke="#94a3b8" tick={{fill: '#94a3b8'}} axisLine={false} tickLine={false} />
              <YAxis stroke="#94a3b8" tick={{fill: '#94a3b8'}} axisLine={false} tickLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '0.5rem', color: '#f8fafc' }}
                itemStyle={{ color: '#818cf8' }}
              />
              <Line type="monotone" dataKey="score" stroke="#6366f1" strokeWidth={3} dot={{ r: 4, fill: '#6366f1', strokeWidth: 2, stroke: '#0f172a' }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}

const ResumeAnalyzer = () => {
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setAnalyzing(true);
    setResult(null);

    const formData = new FormData();
    formData.append('resume', file);

    try {
      // Hit the actual local Flask AI service with multipart/form-data
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
      const res = await axios.post(`${API_URL}/api/analyze-resume`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setResult(res.data);
    } catch (err) {
      console.error(err);
      alert("Ensure the AI Service is running on port 8000!");
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h2 className="text-2xl font-bold">Resume ATS Analyzer</h2>
      
      {!result && (
        <label className="hole-3d p-12 text-center flex flex-col items-center justify-center cursor-pointer hover:border-indigo-500/50 hover:bg-slate-900/50 transition-all group block relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-500/5 via-slate-950 to-slate-950"></div>
          <input 
            type="file" 
            className="hidden" 
            accept=".pdf,.docx,.doc" 
            onChange={handleFileUpload} 
            disabled={analyzing}
          />
          {analyzing ? (
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-indigo-500 mb-4 relative z-10"></div>
          ) : (
            <div className="bg-slate-800 p-4 rounded-full mb-4 shadow-[0_10px_20px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.1)] relative z-10 group-hover:-translate-y-2 transition-transform duration-300">
              <FileText className="w-10 h-10 text-indigo-400" />
            </div>
          )}
          
          <h3 className="text-xl font-medium mb-2 relative z-10 text-slate-200">
            {analyzing ? "AI is extracting and analyzing text..." : "Drag & Drop or Click to upload resume"}
          </h3>
          <p className="text-slate-400 text-sm mb-8 relative z-10">
            {analyzing ? "This may take a few seconds depending on file size" : "PDF, DOCX up to 10MB"}
          </p>
          {!analyzing && (
            <span className="px-8 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-sm transition-colors text-white btn-3d relative z-10">
              Browse Files
            </span>
          )}
        </label>
      )}

      {result && (
        <div className="card-3d p-8 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="flex items-center justify-between border-b border-slate-800 pb-6">
            <div>
              <h3 className="text-2xl font-bold text-white">Analysis Complete</h3>
              <p className="text-slate-400 mt-1">Here is how the AI evaluated your profile</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-black text-indigo-400">{result.score}</div>
              <div className="text-xs text-slate-500 font-medium uppercase tracking-widest mt-1">ATS Score</div>
            </div>
          </div>

          <div className="py-2">
            <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">AI Feedback</h4>
            <p className="text-slate-200 text-lg leading-relaxed bg-indigo-500/10 p-4 rounded-xl border border-indigo-500/20">
              "{result.feedback}"
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-xl">
              <h4 className="text-sm font-bold text-emerald-500 uppercase tracking-wider mb-3">Matched Skills</h4>
              <div className="flex flex-wrap gap-2">
                {result.skills_matched.map((skill: string) => (
                  <span key={skill} className="bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-full text-sm">{skill}</span>
                ))}
              </div>
            </div>
            <div className="bg-rose-500/10 border border-rose-500/20 p-4 rounded-xl">
              <h4 className="text-sm font-bold text-rose-500 uppercase tracking-wider mb-3">Missing Keywords</h4>
              <div className="flex flex-wrap gap-2">
                {result.skills_missing.map((skill: string) => (
                  <span key={skill} className="bg-rose-500/20 text-rose-300 px-3 py-1 rounded-full text-sm">{skill}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-800">
            <button 
              onClick={() => setResult(null)}
              className="px-6 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-sm font-medium transition-colors"
            >
              Analyze Another Resume
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const MockInterviews = () => {
  const [activeRole, setActiveRole] = useState<string | null>(null);
  const [messages, setMessages] = useState<{role: 'ai'|'user', text: string}[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const startInterview = (role: string) => {
    setActiveRole(role);
    setMessages([{ role: 'ai', text: `Hello! I will be your interviewer for the ${role} position today. Are you ready to begin?` }]);
  };

  const sendMessage = async () => {
    if (!input.trim()) return;
    
    const userMessage = input;
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setInput('');
    setLoading(true);

    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
      const res = await axios.post(`${API_URL}/api/mock-interview/chat`, { 
        role: activeRole,
        message: userMessage,
        history: messages
      });
      setMessages(prev => [...prev, { role: 'ai', text: res.data.reply }]);
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { role: 'ai', text: "Error connecting to AI service." }]);
    } finally {
      setLoading(false);
    }
  };

  if (activeRole) {
    return (
      <div className="max-w-4xl mx-auto flex flex-col h-[700px] card-3d overflow-hidden">
        <div className="p-4 border-b border-slate-700/50 flex justify-between items-center bg-slate-800/80 backdrop-blur-md">
          <div>
            <h2 className="text-xl font-bold">{activeRole} Interview</h2>
            <p className="text-xs text-emerald-400">AI Interviewer is online</p>
          </div>
          <button onClick={() => setActiveRole(null)} className="px-4 py-2 bg-rose-500 hover:bg-rose-400 text-white rounded-lg text-sm btn-3d">End Interview</button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6 space-y-6 hole-3d m-4 rounded-2xl bg-slate-900">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-4 rounded-2xl shadow-[0_5px_15px_rgba(0,0,0,0.3)] ${msg.role === 'user' ? 'bg-indigo-600 text-white rounded-tr-sm' : 'bg-slate-800 text-slate-200 border border-slate-700 rounded-tl-sm'}`}>
                {msg.text}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-slate-800 p-4 rounded-2xl rounded-tl-sm text-slate-400 flex gap-2 shadow-[0_5px_15px_rgba(0,0,0,0.3)] border border-slate-700">
                <span className="animate-bounce">.</span><span className="animate-bounce delay-100">.</span><span className="animate-bounce delay-200">.</span>
              </div>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-slate-700/50 bg-slate-800/80 backdrop-blur-md flex gap-4">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Type your answer here..."
            className="flex-1 hole-3d bg-slate-900 border-none px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button 
            onClick={sendMessage}
            disabled={loading || !input.trim()}
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-xl transition-colors btn-3d"
          >
            Send
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">AI Mock Interviews</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {['Software Engineer (Backend)', 'Frontend Developer', 'Data Analyst'].map(role => (
          <div key={role} onClick={() => startInterview(role)} className="card-3d p-6 cursor-pointer group">
            <div className="w-12 h-12 bg-indigo-500/20 rounded-xl flex items-center justify-center mb-4 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]">
              <MessageSquare className="w-6 h-6 text-indigo-400 group-hover:scale-110 transition-transform" />
            </div>
            <h3 className="font-bold text-lg mb-2 group-hover:text-indigo-400 transition-colors">{role}</h3>
            <p className="text-sm text-slate-400 mb-6">Standard 45-min technical and behavioral interview.</p>
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span className="px-4 py-2 bg-indigo-600 text-white rounded-lg font-bold w-full text-center btn-3d">Click to Start</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const SpokenEnglish = () => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [aiReply, setAiReply] = useState('');
  const [score, setScore] = useState<number | null>(null);
  const [evaluating, setEvaluating] = useState(false);

  // Use the native Web Speech API
  const SpeechRecognition = window.SpeechRecognition || (window as any).webkitSpeechRecognition;
  const recognition = SpeechRecognition ? new SpeechRecognition() : null;

  if (recognition) {
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onresult = (event: any) => {
      const text = event.results[0][0].transcript;
      setTranscript(text);
      evaluateSpeech(text);
    };

    recognition.onerror = (event: any) => {
      console.error("Speech recognition error", event.error);
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };
  }

  const toggleListen = () => {
    if (!recognition) {
      alert("Your browser does not support Speech Recognition. Try Google Chrome.");
      return;
    }
    if (isListening) {
      recognition.stop();
      setIsListening(false);
    } else {
      setTranscript('');
      setAiReply('');
      setScore(null);
      recognition.start();
      setIsListening(true);
    }
  };

  const evaluateSpeech = async (text: string) => {
    setEvaluating(true);
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
      const res = await axios.post(`${API_URL}/api/evaluate-speech`, { text });
      setScore(res.data.score);
      setAiReply(res.data.reply);
      
      // AI speaks the reply
      const utterance = new SpeechSynthesisUtterance(res.data.reply);
      utterance.rate = 0.9; // Slightly slower, more natural AI voice
      window.speechSynthesis.speak(utterance);
    } catch (err) {
      console.error(err);
      setAiReply("Error reaching AI microservice.");
    } finally {
      setEvaluating(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h2 className="text-2xl font-bold">Spoken English Practice</h2>
      <p className="text-slate-400">The AI Agent will listen to your answer and rate your spoken English out of 10.</p>
      
      <div className="card-3d p-8 flex flex-col items-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="mb-8 text-center max-w-lg relative z-10">
          <h3 className="text-lg font-bold text-indigo-400 mb-2 uppercase tracking-wider text-sm">Question</h3>
          <p className="text-2xl text-white font-medium">"Tell me about a time you overcame a difficult technical challenge."</p>
        </div>

        <button 
          onClick={toggleListen}
          className={`w-40 h-40 rounded-full flex items-center justify-center transition-all duration-300 relative z-10 ${isListening ? 'bg-rose-500 shadow-[0_0_40px_rgba(244,63,94,0.6),inset_0_-5px_15px_rgba(0,0,0,0.4)] scale-105 animate-pulse' : 'bg-slate-800 shadow-[0_15px_30px_rgba(0,0,0,0.5),inset_0_-5px_10px_rgba(0,0,0,0.6),inset_0_2px_2px_rgba(255,255,255,0.1)] hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.6),inset_0_-5px_10px_rgba(0,0,0,0.6),inset_0_2px_2px_rgba(255,255,255,0.1)] active:translate-y-2 active:shadow-[0_5px_10px_rgba(0,0,0,0.5),inset_0_5px_10px_rgba(0,0,0,0.6)]'}`}
        >
          <Mic className={`w-16 h-16 ${isListening ? 'text-white' : 'text-slate-400'}`} />
        </button>
        <p className="mt-4 text-sm font-medium text-slate-400">
          {isListening ? "Listening... Speak now!" : "Click the mic to answer"}
        </p>

        {transcript && (
          <div className="mt-8 w-full bg-slate-950 p-6 rounded-xl border border-slate-800 relative">
            <span className="absolute -top-3 left-4 bg-slate-950 px-2 text-xs font-bold text-slate-500 uppercase">You said</span>
            <p className="text-slate-300 text-lg leading-relaxed">"{transcript}"</p>
          </div>
        )}

        {evaluating && (
          <div className="mt-6 flex items-center gap-3 text-indigo-400">
            <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-indigo-400"></div>
            <span>AI is thinking...</span>
          </div>
        )}

        {aiReply && (
          <div className="mt-8 w-full bg-indigo-500/10 p-6 rounded-xl border border-indigo-500/20 relative animate-in fade-in slide-in-from-bottom-4">
            <span className="absolute -top-3 left-4 bg-indigo-500 px-2 text-xs font-bold text-indigo-100 rounded uppercase">AI Agent Reply</span>
            <p className="text-indigo-200 text-lg leading-relaxed mt-2">"{aiReply}"</p>
            {score && (
              <div className="mt-6 flex items-center gap-4 border-t border-indigo-500/20 pt-4">
                <span className="text-sm font-medium text-indigo-400">Speaking Score:</span>
                <span className="text-2xl font-black text-indigo-300">{score}/10</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const SkillRoadmap = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h2 className="text-2xl font-bold">Your Custom Roadmap</h2>
      <div className="card-3d p-8">
        <div className="relative border-l-4 border-indigo-900/50 ml-3 md:ml-6 space-y-12 py-4">
          {[
            { title: "Week 1: Advanced React Patterns", status: "completed", desc: "Custom hooks, context API, performance optimization." },
            { title: "Week 2: Backend Node.js & Express", status: "current", desc: "RESTful APIs, middleware, authentication with JWT." },
            { title: "Week 3: Database & ORM (PostgreSQL)", status: "upcoming", desc: "Relational modeling, migrations, query optimization." }
          ].map((item, i) => (
            <div key={i} className="relative pl-10 group">
              <div className={`absolute -left-[24px] top-1 w-12 h-12 rounded-full flex items-center justify-center shadow-[0_5px_15px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.2)] border-4 border-slate-800 z-10 transition-transform group-hover:scale-110 ${item.status === 'completed' ? 'bg-emerald-500' : item.status === 'current' ? 'bg-indigo-500' : 'bg-slate-800 hole-3d border-none'}`}>
                {item.status === 'completed' && <span className="text-white text-lg font-bold">✓</span>}
                {item.status === 'current' && <div className="w-4 h-4 bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.8)]"></div>}
              </div>
              <div className={`p-6 rounded-2xl transition-all ${item.status === 'upcoming' ? 'opacity-50' : 'bg-slate-800/50 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] border border-slate-700/50'}`}>
                <h3 className={`font-bold text-xl ${item.status === 'upcoming' ? 'text-slate-400' : 'text-slate-100'}`}>{item.title}</h3>
                <p className="text-slate-400 mt-2">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const CODING_QUESTIONS = [
  {
    title: "Two Sum",
    difficulty: "Easy",
    description: "Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.",
    exampleInput: "nums = [2,7,11,15], target = 9",
    exampleOutput: "[0,1]",
    startingCode: `def twoSum(nums, target):
    # Write your solution here
    pass`,
    testCode: `
# Hidden Assertions
try:
    assert twoSum([2,7,11,15], 9) == [0,1]
    assert twoSum([3,2,4], 6) == [1,2]
    print("__TESTS_PASSED__")
except AssertionError:
    print("Test failed! Try again.")
`
  },
  {
    title: "FizzBuzz",
    difficulty: "Easy",
    description: "Return a list of strings from 1 to `n` where multiples of 3 are 'Fizz', multiples of 5 are 'Buzz', and multiples of both are 'FizzBuzz'.",
    exampleInput: "n = 5",
    exampleOutput: "['1', '2', 'Fizz', '4', 'Buzz']",
    startingCode: `def fizzBuzz(n):
    # Write your solution here
    pass`,
    testCode: `
try:
    assert fizzBuzz(5) == ['1', '2', 'Fizz', '4', 'Buzz']
    assert fizzBuzz(3) == ['1', '2', 'Fizz']
    print("__TESTS_PASSED__")
except AssertionError:
    print("Test failed! Try again.")
`
  },
  {
    title: "Reverse String",
    difficulty: "Easy",
    description: "Write a function that reverses a string. The input string is given as an array of characters `s`.",
    exampleInput: "s = ['h','e','l','l','o']",
    exampleOutput: "['o','l','l','e','h']",
    startingCode: `def reverseString(s):
    # Write your solution here
    pass`,
    testCode: `
try:
    assert reverseString(['h','e','l','l','o']) == ['o','l','l','e','h']
    print("__TESTS_PASSED__")
except AssertionError:
    print("Test failed! Try again.")
`
  },
  {
    title: "Find Maximum",
    difficulty: "Easy",
    description: "Given an array of numbers, return the maximum value. Do not use the built-in max() function.",
    exampleInput: "arr = [1, 5, 2, 9, 3]",
    exampleOutput: "9",
    startingCode: `def findMax(arr):
    # Write your solution here
    pass`,
    testCode: `
try:
    assert findMax([1, 5, 2, 9, 3]) == 9
    assert findMax([-10, -5, -2]) == -2
    print("__TESTS_PASSED__")
except AssertionError:
    print("Test failed! Try again.")
`
  },
  {
    title: "Palindrome Check",
    difficulty: "Easy",
    description: "Given a string `s`, return `True` if it is a palindrome, and `False` otherwise.",
    exampleInput: "s = 'racecar'",
    exampleOutput: "True",
    startingCode: `def isPalindrome(s):
    # Write your solution here
    pass`,
    testCode: `
try:
    assert isPalindrome('racecar') == True
    assert isPalindrome('hello') == False
    print("__TESTS_PASSED__")
except AssertionError:
    print("Test failed! Try again.")
`
  }
];

const CodingPractice = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const question = CODING_QUESTIONS[currentIdx];

  const [code, setCode] = useState(question.startingCode);
  const [output, setOutput] = useState('');
  const [running, setRunning] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleRun = async () => {
    setRunning(true);
    setSuccess(false);
    setOutput('Running...');
    
    // Inject hidden tests
    const fullCode = code + "\n\n" + question.testCode;

    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
      const res = await axios.post(`${API_URL}/api/execute-code`, { code: fullCode });
      const rawOutput = res.data.output || '';
      
      if (rawOutput.includes('__TESTS_PASSED__')) {
        setOutput("All tests passed! Correct!");
        setSuccess(true);
        // Auto advance after 2 seconds
        setTimeout(() => {
          const nextIdx = (currentIdx + 1) % CODING_QUESTIONS.length;
          setCurrentIdx(nextIdx);
          setCode(CODING_QUESTIONS[nextIdx].startingCode);
          setOutput('');
          setSuccess(false);
        }, 2000);
      } else {
        setOutput(rawOutput.replace('__TESTS_PASSED__', ''));
      }
    } catch (err) {
      console.error(err);
      setOutput('Error executing code. Ensure AI service is running.');
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 h-[calc(100vh-140px)] flex flex-col pb-6">
      <div className="flex justify-between items-center shrink-0">
        <h2 className="text-2xl font-bold">Coding Assessment</h2>
        <button className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-sm font-bold text-white btn-3d" onClick={handleRun} disabled={running}>
          {running ? 'Executing...' : 'Run Code'}
        </button>
      </div>
      
      {success && (
        <div className="bg-emerald-500/20 border border-emerald-500 text-emerald-400 p-4 rounded-xl flex items-center justify-center font-bold animate-pulse shadow-[0_0_20px_rgba(16,185,129,0.3)] shrink-0">
          🎉 Correct! Advancing to the next question...
        </div>
      )}

      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 h-full min-h-[600px]">
        {/* Problem Statement */}
        <div className="card-3d p-8 flex flex-col relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-3xl rounded-full"></div>
          <div className="flex-1 overflow-y-auto z-10 pr-2">
            <span className="text-xs font-bold px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-full border border-emerald-500/30 uppercase tracking-wider">{question.difficulty}</span>
            <h3 className="text-3xl font-black mt-6 mb-4">{question.title}</h3>
            <p className="text-slate-300 text-base leading-relaxed mb-6">
              {question.description.split('\`').map((part, i) => i % 2 === 1 ? <code key={i} className="bg-slate-900 px-2 py-1 rounded-md text-indigo-300 border border-slate-700 font-mono">{part}</code> : part)}
            </p>
            <div className="hole-3d p-6 rounded-xl font-mono text-slate-300">
              <span className="text-indigo-400 font-bold mb-2 block">Example:</span>
              Input: {question.exampleInput}<br/>
              Output: {question.exampleOutput}
            </div>
          </div>
          <div className="mt-6 z-10">
            <h4 className="text-sm font-bold text-slate-400 mb-3 uppercase tracking-wider">Console Output</h4>
            <div className={`hole-3d p-6 font-mono text-sm min-h-[120px] whitespace-pre-wrap ${success ? 'text-emerald-400 font-bold' : 'text-emerald-400'}`}>
              {output || 'Run your code to see output here...'}
            </div>
          </div>
        </div>
        
        {/* Monaco Code Editor */}
        <div className="card-3d flex flex-col overflow-hidden p-2 bg-[#1e1e1e]">
          <div className="border-b border-slate-800 bg-slate-900 p-3 flex gap-2 shrink-0">
            <span className="text-sm text-slate-400 px-3 py-1 bg-slate-800 rounded flex items-center gap-2">
              <Code className="w-4 h-4" /> main.py
            </span>
          </div>
          <div className="flex-1 relative">
            <Editor
              height="100%"
              defaultLanguage="python"
              theme="vs-dark"
              value={code}
              onChange={(value) => setCode(value || '')}
              options={{ minimap: { enabled: false }, fontSize: 14 }}
            />
          </div>
          <div className="p-4 border-t border-slate-800 bg-slate-900 flex justify-end gap-3 shrink-0">
            <button 
              onClick={handleRun}
              disabled={running}
              className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold rounded-xl transition-colors disabled:opacity-50 btn-3d"
            >
              {running ? 'Executing...' : 'Run Code'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
