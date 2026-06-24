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
    <div className="min-h-screen bg-slate-950 flex font-sans text-slate-50">
      {/* Sidebar Mobile */}
      <div className={`fixed inset-0 z-40 lg:hidden ${sidebarOpen ? 'block' : 'hidden'}`}>
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={() => setSidebarOpen(false)}></div>
        <div className="fixed inset-y-0 left-0 w-64 bg-slate-900 border-r border-slate-800 p-4">
          <div className="flex justify-between items-center mb-8">
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400">CareerForge AI</span>
            <button onClick={() => setSidebarOpen(false)}><X className="w-6 h-6 text-slate-400" /></button>
          </div>
          <nav className="space-y-2">
            {navItems.map((item) => (
              <Link key={item.name} to={item.path} onClick={() => setSidebarOpen(false)} className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${location.pathname === item.path ? 'bg-indigo-600/10 text-indigo-400' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'}`}>
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.name}</span>
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Sidebar Desktop */}
      <div className="hidden lg:flex flex-col w-64 bg-slate-900 border-r border-slate-800 fixed h-full">
        <div className="p-6">
          <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400">CareerForge AI</span>
        </div>
        <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
          {navItems.map((item) => (
            <Link key={item.name} to={item.path} className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${location.pathname === item.path ? 'bg-indigo-600/10 text-indigo-400' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'}`}>
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.name}</span>
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-slate-800">
          <Link to="/" className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-slate-200 transition-colors">
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Sign Out</span>
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 lg:ml-64 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-4 lg:px-8 shrink-0">
          <button className="lg:hidden text-slate-400 hover:text-slate-200" onClick={() => setSidebarOpen(true)}>
            <Menu className="w-6 h-6" />
          </button>
          <div className="hidden lg:block">
            <h1 className="text-xl font-semibold">Dashboard Overview</h1>
          </div>
          <div className="flex items-center gap-4">
            <button className="text-slate-400 hover:text-slate-200 relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-0 right-0 w-2 h-2 bg-indigo-500 rounded-full"></span>
            </button>
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-cyan-500 flex items-center justify-center text-sm font-bold text-white cursor-pointer">
              JD
            </div>
          </div>
        </header>

        {/* Scrollable Main Area */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          <Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/resume" element={<ResumeAnalyzer />} />
            <Route path="/interview" element={<MockInterviews />} />
            <Route path="/roadmap" element={<SkillRoadmap />} />
            <Route path="/coding" element={<CodingPractice />} />
            <Route path="/spoken-english" element={<SpokenEnglish />} />
            <Route path="*" element={<div className="text-center mt-20 text-slate-400">Feature coming soon!</div>} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

// ... Overview Component ...
const Overview = () => {
  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-400 mb-1">Current ATS Score</p>
              <h3 className="text-3xl font-bold text-white">85<span className="text-lg text-slate-500">/100</span></h3>
            </div>
            <div className="p-3 bg-indigo-500/10 rounded-lg text-indigo-400">
              <FileText className="w-6 h-6" />
            </div>
          </div>
          <p className="mt-4 text-sm text-emerald-400 flex items-center gap-1">
            ↑ 12% from last week
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-400 mb-1">Interviews Practiced</p>
              <h3 className="text-3xl font-bold text-white">4</h3>
            </div>
            <div className="p-3 bg-cyan-500/10 rounded-lg text-cyan-400">
              <MessageSquare className="w-6 h-6" />
            </div>
          </div>
          <p className="mt-4 text-sm text-slate-400 flex items-center gap-1">
            2 scheduled this week
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-400 mb-1">Problems Solved</p>
              <h3 className="text-3xl font-bold text-white">28</h3>
            </div>
            <div className="p-3 bg-purple-500/10 rounded-lg text-purple-400">
              <Code className="w-6 h-6" />
            </div>
          </div>
          <p className="mt-4 text-sm text-emerald-400 flex items-center gap-1">
            ↑ 5 this week
          </p>
        </div>
      </div>

      {/* Chart Section */}
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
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
      const res = await axios.post('http://localhost:8000/api/analyze-resume', formData, {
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
        <label className="border-2 border-dashed border-slate-700 bg-slate-900 rounded-2xl p-12 text-center flex flex-col items-center justify-center cursor-pointer hover:border-indigo-500 hover:bg-slate-800 transition-all group block">
          <input 
            type="file" 
            className="hidden" 
            accept=".pdf,.docx,.doc" 
            onChange={handleFileUpload} 
            disabled={analyzing}
          />
          {analyzing ? (
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-indigo-500 mb-4"></div>
          ) : (
            <FileText className="w-16 h-16 text-slate-500 mb-4 group-hover:text-indigo-400 transition-colors" />
          )}
          
          <h3 className="text-xl font-medium mb-2">
            {analyzing ? "AI is extracting and analyzing text..." : "Drag & Drop or Click to upload resume"}
          </h3>
          <p className="text-slate-400 text-sm mb-6">
            {analyzing ? "This may take a few seconds depending on file size" : "PDF, DOCX up to 10MB (Real file upload!)"}
          </p>
          {!analyzing && (
            <span className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-sm font-medium transition-colors text-white">
              Browse Files
            </span>
          )}
        </label>
      )}

      {result && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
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
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">AI Mock Interviews</h2>
        <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-sm font-medium">Start New Interview</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {['Software Engineer (Backend)', 'Frontend Developer', 'Data Analyst'].map(role => (
          <div key={role} className="bg-slate-900 border border-slate-800 p-6 rounded-xl hover:border-slate-700 cursor-pointer">
            <h3 className="font-bold text-lg mb-2">{role}</h3>
            <p className="text-sm text-slate-400 mb-4">Standard 45-min technical and behavioral interview.</p>
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Last practiced: 2 days ago</span>
              <span className="text-indigo-400 font-medium">Avg Score: 8/10</span>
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
      const res = await axios.post('http://localhost:8000/api/evaluate-speech', { text });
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
      
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 flex flex-col items-center">
        
        <div className="mb-8 text-center max-w-lg">
          <h3 className="text-lg font-bold text-indigo-400 mb-2">Question:</h3>
          <p className="text-xl text-slate-200">"Tell me about a time you overcame a difficult technical challenge."</p>
        </div>

        <button 
          onClick={toggleListen}
          className={`w-32 h-32 rounded-full flex items-center justify-center transition-all ${isListening ? 'bg-rose-500/20 text-rose-500 border-2 border-rose-500 animate-pulse' : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border-2 border-transparent'}`}
        >
          <Mic className={`w-12 h-12 ${isListening ? 'animate-bounce' : ''}`} />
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
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <div className="relative border-l-2 border-indigo-600/30 ml-3 md:ml-6 space-y-8 py-4">
          {[
            { title: "Week 1: Advanced React Patterns", status: "completed", desc: "Custom hooks, context API, performance optimization." },
            { title: "Week 2: Backend Node.js & Express", status: "current", desc: "RESTful APIs, middleware, authentication with JWT." },
            { title: "Week 3: Database & ORM (PostgreSQL)", status: "upcoming", desc: "Relational modeling, migrations, query optimization." }
          ].map((item, i) => (
            <div key={i} className="relative pl-8">
              <div className={`absolute -left-[21px] top-1 w-10 h-10 rounded-full flex items-center justify-center border-4 border-slate-950 ${item.status === 'completed' ? 'bg-emerald-500' : item.status === 'current' ? 'bg-indigo-500' : 'bg-slate-700'}`}>
                {item.status === 'completed' && <span className="text-white text-xs">✓</span>}
                {item.status === 'current' && <div className="w-2 h-2 bg-white rounded-full"></div>}
              </div>
              <h3 className={`font-bold text-lg ${item.status === 'upcoming' ? 'text-slate-400' : 'text-slate-200'}`}>{item.title}</h3>
              <p className="text-slate-400 text-sm mt-1">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const CodingPractice = () => {
  const [code, setCode] = useState(`def twoSum(nums, target):
    # Write your solution here
    print("Abhisek Maharana")
    pass

print(twoSum([2, 7, 11, 15], 9))`);
  const [output, setOutput] = useState('');
  const [running, setRunning] = useState(false);

  const handleRun = async () => {
    setRunning(true);
    setOutput('Running...');
    try {
      const res = await axios.post('http://localhost:8000/api/execute-code', { code });
      setOutput(res.data.output || 'Code executed successfully with no output.');
    } catch (err) {
      console.error(err);
      setOutput('Error executing code. Ensure AI service is running.');
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 h-full flex flex-col pb-10">
      <h2 className="text-2xl font-bold shrink-0">Coding Assessment Environment</h2>
      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 h-full min-h-[600px]">
        {/* Problem Statement */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col">
          <div className="flex-1 overflow-y-auto">
            <span className="text-xs font-bold px-2 py-1 bg-emerald-500/10 text-emerald-400 rounded uppercase">Easy</span>
            <h3 className="text-xl font-bold mt-4 mb-2">Two Sum</h3>
            <p className="text-slate-300 text-sm leading-relaxed mb-4">
              Given an array of integers <code>nums</code> and an integer <code>target</code>, return indices of the two numbers such that they add up to <code>target</code>.
            </p>
            <div className="bg-slate-950 p-4 rounded-lg text-sm font-mono text-slate-300">
              Input: nums = [2,7,11,15], target = 9<br/>
              Output: [0,1]
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-slate-800">
            <h4 className="text-sm font-bold text-slate-400 mb-2 uppercase">Console Output</h4>
            <div className="bg-slate-950 p-4 rounded-lg font-mono text-sm min-h-[120px] text-emerald-400 whitespace-pre-wrap">
              {output || 'Run your code to see output here...'}
            </div>
          </div>
        </div>
        
        {/* Monaco Code Editor */}
        <div className="bg-[#1e1e1e] border border-slate-800 rounded-xl flex flex-col overflow-hidden">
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
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-sm font-medium rounded-lg transition-colors flex items-center gap-2 disabled:opacity-50"
            >
              {running ? 'Executing...' : 'Run Code'}
            </button>
            <button className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-sm font-medium rounded-lg transition-colors">
              Submit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
