
import React, { useState, useEffect, useMemo } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  BookOpen, 
  LayoutDashboard, 
  Code, 
  BrainCircuit, 
  Users, 
  Terminal,
  CheckCircle2,
  Search,
  Menu,
  X,
  LogOut,
  GraduationCap,
  Briefcase,
  Bell,
  Settings,
  HelpCircle,
  Timer,
  Trophy
} from 'lucide-react';

import { CategoryType, Resource, UserProgress, UserRole, StudentProfile } from './types';
import { INITIAL_RESOURCES, MOCK_STUDENTS } from './constants';
import Dashboard from './components/Dashboard';
import ResourceCard from './components/ResourceCard';
import GeminiAssistant from './components/GeminiAssistant';
import RoleSelector from './components/RoleSelector';
import TeacherDashboard from './components/TeacherDashboard';

const App: React.FC = () => {
  const [userRole, setUserRole] = useState<UserRole>(() => {
    const saved = localStorage.getItem('user_role');
    return (saved as UserRole) || UserRole.NONE;
  });

  const [resources] = useState<Resource[]>(INITIAL_RESOURCES);
  const [progress, setProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem('placement_progress');
    return saved ? JSON.parse(saved) : { completedIds: [] };
  });

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    localStorage.setItem('placement_progress', JSON.stringify(progress));
  }, [progress]);

  useEffect(() => {
    localStorage.setItem('user_role', userRole);
  }, [userRole]);

  const toggleComplete = (id: string) => {
    if (userRole === UserRole.TEACHER) return;
    setProgress(prev => {
      const completed = prev.completedIds.includes(id)
        ? prev.completedIds.filter(i => i !== id)
        : [...prev.completedIds, id];
      return { ...prev, completedIds: completed };
    });
  };

  const filteredResources = useMemo(() => {
    return resources.filter(r => 
      r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }, [resources, searchQuery]);

  const allStudents: StudentProfile[] = useMemo(() => {
    const localStudent: StudentProfile = {
      id: 'local-student',
      name: 'User (You)',
      progress: progress
    };
    return [localStudent, ...MOCK_STUDENTS];
  }, [progress]);

  const stats = useMemo(() => {
    return Object.values(CategoryType).map(cat => ({
      category: cat,
      total: resources.filter(r => r.category === cat).length,
      completed: resources.filter(r => r.category === cat && progress.completedIds.includes(r.id)).length
    }));
  }, [resources, progress]);

  const handleLogout = () => {
    setUserRole(UserRole.NONE);
    localStorage.removeItem('user_role');
  };

  if (userRole === UserRole.NONE) {
    return <RoleSelector onSelect={(role) => setUserRole(role)} />;
  }

  return (
    <Router>
      <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
        {isSidebarOpen && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 md:hidden" onClick={() => setIsSidebarOpen(false)} />
        )}

        <aside className={`
          fixed md:relative z-50 h-full w-72 bg-white border-r border-slate-200/60 shadow-xl md:shadow-none
          transition-transform duration-300 transform flex flex-col
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}>
          <div className="p-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
                <BookOpen size={24} />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-extrabold text-slate-900 tracking-tight leading-tight">Placement Prep</span>
                <span className="text-[10px] text-indigo-500 font-bold uppercase tracking-widest leading-tight">Your Career Launchpad</span>
              </div>
            </div>
          </div>

          <nav className="flex-1 px-4 space-y-1 overflow-y-auto pb-4">
            <div className="px-4 py-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Main Menu</div>
            <NavItem to="/" icon={<LayoutDashboard size={20} />} label={userRole === UserRole.TEACHER ? "Overview" : "Home Dashboard"} />
            
            <div className="pt-6 px-4 py-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Learning Paths</div>
            <NavItem to="/category/DSA" icon={<Code size={20} />} label="DSA Roadmap" />
            <NavItem to="/category/Aptitude" icon={<BrainCircuit size={20} />} label="Aptitude Mastery" />
            <NavItem to="/category/HR" icon={<Users size={20} />} label="Interview Skills" />
            <NavItem to="/category/Technical" icon={<Terminal size={20} />} label="Technical Core" />

            <div className="pt-6 px-4 py-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Assessments</div>
            <NavItem to="/category/Mock" icon={<Timer size={20} />} label="Mock Tests" />

            <div className="pt-6 px-4 py-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Support</div>
            <div className="opacity-50 pointer-events-none">
              <NavItem to="#" icon={<Settings size={20} />} label="Settings" />
              <NavItem to="#" icon={<HelpCircle size={20} />} label="Help Center" />
            </div>
          </nav>

          <div className="p-4 mx-4 mb-6 bg-slate-50 rounded-2xl border border-slate-100 flex items-center gap-3">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold shadow-sm ${userRole === UserRole.STUDENT ? 'bg-indigo-100 text-indigo-700' : 'bg-violet-100 text-violet-700'}`}>
              {userRole === UserRole.STUDENT ? 'ST' : 'TE'}
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-bold text-slate-900 truncate">John Doe</p>
              <p className="text-[10px] text-slate-500 font-medium uppercase tracking-tighter italic">{userRole} Mode</p>
            </div>
            <button onClick={handleLogout} className="p-2 text-slate-400 hover:text-rose-600 transition-colors">
              <LogOut size={18} />
            </button>
          </div>
        </aside>

        <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
          <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-100 flex items-center justify-between px-8 shrink-0 z-30">
            <button className="p-2 md:hidden text-slate-600" onClick={() => setIsSidebarOpen(true)}>
              <Menu size={24} />
            </button>

            <div className="flex-1 max-w-2xl hidden md:block relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Search resources, mock tests, or topics..." 
                className="w-full pl-12 pr-4 py-2.5 bg-slate-100 border-none rounded-xl focus:ring-2 focus:ring-indigo-500 text-sm text-slate-900 placeholder:text-slate-400 transition-all font-medium"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="flex items-center gap-6">
              <div className="hidden sm:flex items-center gap-4">
                <button className="relative p-2 text-slate-400 hover:bg-slate-50 rounded-lg">
                  <Bell size={20} />
                  <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
                </button>
                <div className="h-8 w-px bg-slate-100"></div>
                <GeminiAssistant />
              </div>
            </div>
          </header>

          <div className="flex-1 overflow-y-auto p-8 lg:p-12">
            <Routes>
              <Route path="/" element={
                userRole === UserRole.STUDENT 
                  ? <Dashboard stats={stats} progress={progress} resources={resources} />
                  : <TeacherDashboard students={allStudents} resources={resources} />
              } />
              <Route path="/category/:categoryName" element={
                <CategoryView 
                  resources={filteredResources} 
                  progress={progress} 
                  onToggle={toggleComplete} 
                  userRole={userRole}
                />
              } />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
};

const NavItem: React.FC<{ to: string, icon: React.ReactNode, label: string }> = ({ to, icon, label }) => {
  const location = useLocation();
  const isActive = location.pathname === to || (to !== '/' && location.pathname.startsWith(to));

  return (
    <Link 
      to={to} 
      className={`
        flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all
        ${isActive 
          ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' 
          : 'text-slate-500 hover:bg-indigo-50/50 hover:text-indigo-600'}
      `}
    >
      <span className={isActive ? 'text-white' : 'text-slate-400'}>{icon}</span>
      {label}
    </Link>
  );
};

const CategoryView: React.FC<{ resources: Resource[], progress: UserProgress, onToggle: (id: string) => void, userRole: UserRole }> = ({ resources, progress, onToggle, userRole }) => {
  const location = useLocation();
  const categoryParam = location.pathname.split('/').pop() || '';
  const displayCategory = categoryParam === 'DSA' ? CategoryType.DSA : 
                          categoryParam === 'Aptitude' ? CategoryType.APTITUDE :
                          categoryParam === 'HR' ? CategoryType.HR : 
                          categoryParam === 'Mock' ? CategoryType.MOCK_TEST :
                          CategoryType.TECHNICAL;

  const catResources = resources.filter(r => r.category === displayCategory);
  const completedCount = catResources.filter(r => progress.completedIds.includes(r.id)).length;
  const percentage = catResources.length > 0 ? Math.round((completedCount / catResources.length) * 100) : 0;

  return (
    <div className="max-w-7xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-extrabold uppercase rounded-md">
              {displayCategory === CategoryType.MOCK_TEST ? 'Examination' : 'Topic View'}
            </span>
          </div>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
            {displayCategory}
          </h1>
          <p className="text-slate-500 mt-2 text-lg">
            {displayCategory === CategoryType.MOCK_TEST 
              ? "Put your preparation to the test with real-time simulated exams."
              : userRole === UserRole.TEACHER 
                ? `Reviewing cohort alignment for ${displayCategory.toLowerCase()}.` 
                : `Master high-yield ${displayCategory.toLowerCase()} topics systematically.`}
          </p>
        </div>
        
        {userRole === UserRole.STUDENT && (
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-6 min-w-[280px]">
            <div className="flex-1">
              <div className="flex justify-between items-end mb-2">
                <span className="text-sm font-extrabold text-slate-900">
                  {displayCategory === CategoryType.MOCK_TEST ? 'Completed Tests' : 'Completion'}
                </span>
                <span className="text-xs font-bold text-indigo-600">{percentage}%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2">
                <div 
                  className="bg-indigo-600 h-2 rounded-full transition-all duration-1000"
                  style={{ width: `${percentage}%` }}
                />
              </div>
              <p className="text-[10px] text-slate-400 mt-2 font-bold uppercase">{completedCount} of {catResources.length} finished</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600">
              {displayCategory === CategoryType.MOCK_TEST ? <Trophy size={24} /> : <CheckCircle2 size={24} />}
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {catResources.length > 0 ? (
          catResources.map(resource => (
            <ResourceCard 
              key={resource.id} 
              resource={resource} 
              isCompleted={progress.completedIds.includes(resource.id)}
              onToggle={() => onToggle(resource.id)}
              readOnly={userRole === UserRole.TEACHER}
            />
          ))
        ) : (
          <div className="col-span-full py-20 text-center bg-white rounded-3xl border-2 border-dashed border-slate-200">
            <Search className="mx-auto mb-4 text-slate-300" size={48} />
            <h3 className="text-xl font-bold text-slate-900">No content here yet</h3>
            <p className="text-slate-500">The instructors are updating this curriculum. Check back soon!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
