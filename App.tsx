import React, { useState } from 'react';
import { AppView, Project } from './types';
import { ICONS } from './constants';
import ProjectCard from './components/ProjectCard';
import ChatInterface from './components/ChatInterface';
import Roadmap from './components/Roadmap';
import GreatWork from './components/GreatWork';

type View = AppView | 'great-work';

const PROJECTS: Project[] = [
  { id: 'multimodal', name: 'Multimodal Starter', description: 'A starter for text and image chat apps using a Gemini cloud bridge.', status: 'beta', stars: 124, repoUrl: '#', icon: <ICONS.Code /> },
  { id: 'ollama-setup', name: 'Ollama Setup', description: 'A setup utility for local model workflows.', status: 'alpha', stars: 82, repoUrl: '#', icon: <ICONS.Terminal /> },
  { id: 'docs', name: 'HeavenzFire Docs', description: 'Vision, mission, and technical documentation for the ecosystem.', status: 'stable', stars: 210, repoUrl: '#', icon: <ICONS.Box /> }
];

export default function App() {
  const [activeView, setActiveView] = useState<View>('great-work');

  const renderContent = () => {
    if (activeView === 'great-work') return <GreatWork />;

    switch (activeView) {
      case AppView.DASHBOARD:
        return (
          <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <header className="max-w-2xl">
              <h1 className="mb-6 text-4xl font-extrabold tracking-tight text-white md:text-6xl">Empowering <span className="text-orange-500">Builders</span> with Multimodal AI.</h1>
              <p className="text-lg leading-relaxed text-slate-400 md:text-xl">Explore HeavenzFire projects, working prototypes, and the engineering roadmap.</p>
            </header>
            <section>
              <div className="mb-8 flex items-center justify-between"><h2 className="flex items-center gap-2 text-2xl font-bold text-slate-100"><ICONS.Box /> Core Repositories</h2><a href="https://github.com/HeavenzFire" target="_blank" rel="noreferrer" className="text-sm font-medium text-orange-500 hover:text-orange-400">View on GitHub →</a></div>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">{PROJECTS.map(project => <ProjectCard key={project.id} project={project} onClick={() => project.id === 'multimodal' && setActiveView(AppView.MULTIMODAL_STARTER)} />)}</div>
            </section>
            <section className="rounded-3xl border border-slate-800 bg-slate-900/30 p-8"><div className="mx-auto max-w-4xl"><h2 className="mb-12 text-center text-2xl font-bold">90-Day Execution Roadmap</h2><Roadmap /></div></section>
          </div>
        );
      case AppView.MULTIMODAL_STARTER:
        return (
          <div className="space-y-6 animate-in zoom-in-95 duration-500">
            <div className="flex items-center justify-between"><div><button onClick={() => setActiveView(AppView.DASHBOARD)} className="mb-2 flex items-center gap-2 text-sm text-slate-500 hover:text-slate-300">← Back to Dashboard</button><h1 className="text-3xl font-bold text-white">Multimodal Starter Sandbox</h1></div><div className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 px-4 py-2"><span className="font-mono text-xs uppercase text-slate-500">Backend:</span><span className="font-mono text-xs font-bold text-amber-400">GEMINI CLOUD</span></div></div>
            <p className="text-sm text-slate-500">This existing sandbox sends prompts and uploaded images to the configured Gemini API. Do not enter sensitive information.</p>
            <ChatInterface />
          </div>
        );
      case AppView.ROADMAP:
        return <section className="rounded-3xl border border-slate-800 bg-slate-900/30 p-8"><h1 className="mb-8 text-3xl font-bold">Engineering Roadmap</h1><Roadmap /></section>;
      default:
        return <div className="text-white">Select an environment.</div>;
    }
  };

  return (
    <div className="flex min-h-screen overflow-hidden bg-[#020617] text-slate-100">
      <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-800 bg-[#020617] lg:flex">
        <div className="p-8">
          <button onClick={() => setActiveView('great-work')} className="group flex items-center gap-3 text-left">
            <span className="relative rounded-lg bg-orange-600 p-2 shadow-[0_0_20px_rgba(234,88,12,0.5)] transition-transform group-hover:scale-110"><ICONS.Fire /><span className="absolute -right-1 -top-1 text-blue-300"><ICONS.Halo /></span></span>
            <span className="text-2xl font-extrabold tracking-tighter text-white">HeavenzFire</span>
          </button>
        </div>
        <nav className="flex-1 space-y-2 px-4 py-4">
          <NavItem active={activeView === 'great-work'} onClick={() => setActiveView('great-work')} label="The Great Work" icon={<ICONS.Fire />} />
          <NavItem active={activeView === AppView.DASHBOARD} onClick={() => setActiveView(AppView.DASHBOARD)} label="Dashboard" icon={<ICONS.Box />} />
          <NavItem active={activeView === AppView.MULTIMODAL_STARTER} onClick={() => setActiveView(AppView.MULTIMODAL_STARTER)} label="Code Sandbox" icon={<ICONS.Code />} />
          <NavItem active={activeView === AppView.ROADMAP} onClick={() => setActiveView(AppView.ROADMAP)} label="Roadmap" icon={<ICONS.Terminal />} />
        </nav>
        <div className="p-8"><div className="rounded-xl border border-slate-800 bg-slate-900 p-4"><p className="mb-3 text-[10px] font-bold uppercase tracking-widest text-slate-500">Community Status</p><div className="space-y-2 text-xs"><div className="flex justify-between"><span>Stars</span><span className="font-bold text-orange-500">416</span></div><div className="flex justify-between"><span>Contributors</span><span className="font-bold text-blue-500">12</span></div></div></div></div>
      </aside>
      <main className="relative flex-1 overflow-y-auto bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-blue-900/10 via-slate-950 to-slate-950 px-4 py-8 md:px-8 md:py-12">
        <div className="mx-auto max-w-6xl">{renderContent()}</div>
        <div className="pointer-events-none fixed right-0 top-0 -z-10 h-[500px] w-[500px] bg-orange-600/5 blur-[150px]" />
        <div className="pointer-events-none fixed bottom-0 left-0 -z-10 h-[500px] w-[500px] bg-blue-600/5 blur-[150px]" />
      </main>
    </div>
  );
}

function NavItem({ active, label, icon, onClick }: { active: boolean; label: string; icon: React.ReactNode; onClick: () => void }) {
  return <button onClick={onClick} className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left transition-all ${active ? 'bg-slate-800 text-white shadow-lg' : 'text-slate-500 hover:bg-slate-900 hover:text-slate-300'}`}><span className={active ? 'text-orange-500' : ''}>{icon}</span><span className="text-sm font-semibold">{label}</span></button>;
}
