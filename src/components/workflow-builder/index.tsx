'use client';

import { useState, useRef } from 'react';
import { Play, Plus, Trash2, Bot, Layers, ArrowRight, CheckCircle2, Terminal } from 'lucide-react';

interface WorkflowNode {
  id: string;
  name: string;
  type: 'trigger' | 'action' | 'output';
  x: number;
  y: number;
  status: 'idle' | 'running' | 'success';
}

const TEMPLATE_NODES = {
  trigger: [
    { name: 'New Lead Submitted', type: 'trigger' },
    { name: 'Incoming Webhook Event', type: 'trigger' },
    { name: 'WhatsApp Message Inbound', type: 'trigger' }
  ],
  action: [
    { name: 'AI GPT-4o Agent Reasoning', type: 'action' },
    { name: 'Scrape & Verify Company Data', type: 'action' },
    { name: 'Translate & Summarize Email', type: 'action' },
    { name: 'Update HubSpot Pipeline', type: 'action' }
  ],
  output: [
    { name: 'Send WhatsApp Notification', type: 'output' },
    { name: 'Draft Cold Email & Send', type: 'output' },
    { name: 'Schedule Calendly Slot', type: 'output' }
  ]
};

export default function WorkflowBuilder() {
  const [nodes, setNodes] = useState<WorkflowNode[]>([
    { id: '1', name: 'New Lead Submitted', type: 'trigger', x: 80, y: 150, status: 'idle' },
    { id: '2', name: 'AI GPT-4o Agent Reasoning', type: 'action', x: 340, y: 100, status: 'idle' },
    { id: '3', name: 'Update HubSpot Pipeline', type: 'action', x: 340, y: 220, status: 'idle' },
    { id: '4', name: 'Send WhatsApp Notification', type: 'output', x: 620, y: 150, status: 'idle' }
  ]);

  const [activeConnections, setActiveConnections] = useState<{from: string, to: string}[]>([
    { from: '1', to: '2' },
    { from: '1', to: '3' },
    { from: '2', to: '4' },
    { from: '3', to: '4' }
  ]);

  const [isRunning, setIsRunning] = useState(false);
  const [logs, setLogs] = useState<string[]>(['Workflow editor loaded. Drag nodes or click Play.']);
  const canvasRef = useRef<HTMLDivElement>(null);
  const [draggingNodeId, setDraggingNodeId] = useState<string | null>(null);
  const dragOffsetRef = useRef({ x: 0, y: 0 });

  const addNode = (name: string, type: 'trigger' | 'action' | 'output') => {
    const id = `node-${Math.random().toString(36).substr(2, 5)}`;
    const newX = type === 'trigger' ? 60 : type === 'action' ? 320 : 600;
    const newY = 100 + Math.random() * 150;
    
    const newNode: WorkflowNode = { id, name, type, x: newX, y: newY, status: 'idle' };
    setNodes([...nodes, newNode]);
    addLog(`Added Node: "${name}" (${type})`);
  };

  const deleteNode = (id: string) => {
    setNodes(nodes.filter(n => n.id !== id));
    setActiveConnections(activeConnections.filter(c => c.from !== id && c.to !== id));
    addLog(`Deleted node ${id}`);
  };

  const addLog = (msg: string) => {
    const time = new Date().toLocaleTimeString();
    setLogs(prev => [...prev, `[${time}] ${msg}`]);
  };

  const handleMouseDown = (id: string, e: React.MouseEvent) => {
    const node = nodes.find(n => n.id === id);
    if (!node) return;
    setDraggingNodeId(id);
    dragOffsetRef.current = {
      x: e.clientX - node.x,
      y: e.clientY - node.y
    };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!draggingNodeId || !canvasRef.current) return;
    const canvasBounds = canvasRef.current.getBoundingClientRect();
    
    // Calculate relative positioning
    let newX = e.clientX - dragOffsetRef.current.x;
    let newY = e.clientY - dragOffsetRef.current.y;
    
    // Bounds restrict
    newX = Math.max(10, Math.min(newX, canvasBounds.width - 200));
    newY = Math.max(10, Math.min(newY, canvasBounds.height - 80));

    setNodes(nodes.map(n => n.id === draggingNodeId ? { ...n, x: newX, y: newY } : n));
  };

  const handleMouseUp = () => {
    setDraggingNodeId(null);
  };

  // Run flow simulation
  const runWorkflow = async () => {
    if (isRunning) return;
    setIsRunning(true);
    addLog('Starting test execution run...');
    
    // Reset statuses
    setNodes(prev => prev.map(n => ({ ...n, status: 'idle' })));
    
    // Step 1: Trigger
    await sleep(1000);
    setNodes(prev => prev.map(n => n.type === 'trigger' ? { ...n, status: 'running' } : n));
    addLog('Executing Triggers... webhook request verified.');
    
    await sleep(1000);
    setNodes(prev => prev.map(n => n.type === 'trigger' ? { ...n, status: 'success' } : n));
    
    // Step 2: Actions
    setNodes(prev => prev.map(n => n.type === 'action' ? { ...n, status: 'running' } : n));
    addLog('Dispatching AI Prompt nodes... fetching token variables...');
    
    await sleep(1500);
    setNodes(prev => prev.map(n => n.type === 'action' ? { ...n, status: 'success' } : n));
    addLog('GPT-4o Agent reasoning complete. CRM entries updated.');
    
    // Step 3: Outputs
    setNodes(prev => prev.map(n => n.type === 'output' ? { ...n, status: 'running' } : n));
    addLog('Pushing integrations output alerts...');
    
    await sleep(1000);
    setNodes(prev => prev.map(n => n.type === 'output' ? { ...n, status: 'success' } : n));
    addLog('WhatsApp alert delivered successfully! Run status: SUCCESS.');
    
    setIsRunning(false);
  };

  const sleep = (ms: number) => new Promise(res => setTimeout(res, ms));

  return (
    <div className="glass-card rounded-2xl p-6 border border-white/10 relative">
      {/* Visual Workspace Container */}
      <div className="flex justify-between items-center mb-6 pb-4 border-b border-brand-darkgray/40">
        <div>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <Bot className="w-5 h-5 text-brand-primary" /> Visual AI Workflow Builder
          </h3>
          <p className="text-xs text-brand-gray mt-0.5">Drag blocks, test connections, and deploy workflow blueprints</p>
        </div>
        
        <button
          onClick={runWorkflow}
          disabled={isRunning}
          className={`px-5 py-2.5 rounded-lg text-xs uppercase tracking-wider font-bold inline-flex items-center gap-2 transition-all cursor-pointer ${
            isRunning 
              ? 'bg-brand-primary/40 text-brand-gray cursor-not-allowed animate-pulse'
              : 'bg-brand-primary hover:bg-brand-secondary text-white shadow-md shadow-emerald-950/40 glow-btn'
          }`}
        >
          <Play className="w-4 h-4 fill-current" /> {isRunning ? 'Running test...' : 'Test Workflow'}
        </button>
      </div>

      {/* Grid Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Node Drawer Side Panel */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-brand-bg/50 border border-brand-darkgray/60 rounded-xl p-4 space-y-4 h-[400px] overflow-y-auto">
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-accent mb-2">Node templates</h4>
            
            {/* Triggers template */}
            <div className="space-y-1.5">
              <span className="text-[10px] text-brand-gray/80 font-bold uppercase">1. Triggers</span>
              {TEMPLATE_NODES.trigger.map(t => (
                <button
                  key={t.name}
                  onClick={() => addNode(t.name, 'trigger')}
                  className="w-full text-left bg-brand-darkgray/40 hover:bg-brand-darkgray text-xs text-white p-2.5 rounded-lg border border-white/5 hover:border-brand-primary/50 transition-colors flex items-center justify-between group cursor-pointer"
                >
                  <span>{t.name}</span>
                  <Plus className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 text-brand-primary" />
                </button>
              ))}
            </div>

            {/* Actions template */}
            <div className="space-y-1.5 pt-2">
              <span className="text-[10px] text-brand-gray/80 font-bold uppercase">2. Actions (AI)</span>
              {TEMPLATE_NODES.action.map(t => (
                <button
                  key={t.name}
                  onClick={() => addNode(t.name, 'action')}
                  className="w-full text-left bg-brand-darkgray/40 hover:bg-brand-darkgray text-xs text-white p-2.5 rounded-lg border border-white/5 hover:border-brand-primary/50 transition-colors flex items-center justify-between group cursor-pointer"
                >
                  <span>{t.name}</span>
                  <Plus className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 text-brand-primary" />
                </button>
              ))}
            </div>

            {/* Outputs template */}
            <div className="space-y-1.5 pt-2">
              <span className="text-[10px] text-brand-gray/80 font-bold uppercase">3. Outputs</span>
              {TEMPLATE_NODES.output.map(t => (
                <button
                  key={t.name}
                  onClick={() => addNode(t.name, 'output')}
                  className="w-full text-left bg-brand-darkgray/40 hover:bg-brand-darkgray text-xs text-white p-2.5 rounded-lg border border-white/5 hover:border-brand-primary/50 transition-colors flex items-center justify-between group cursor-pointer"
                >
                  <span>{t.name}</span>
                  <Plus className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 text-brand-primary" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Canvas Area */}
        <div className="lg:col-span-3">
          <div
            ref={canvasRef}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            className="w-full h-[400px] bg-brand-bg border border-brand-darkgray dot-bg rounded-xl relative overflow-hidden select-none"
          >
            {/* SVG Connecting paths */}
            <svg className="absolute inset-0 pointer-events-none w-full h-full z-0">
              {activeConnections.map((conn, idx) => {
                const nodeFrom = nodes.find(n => n.id === conn.from);
                const nodeTo = nodes.find(n => n.id === conn.to);
                if (!nodeFrom || !nodeTo) return null;

                // Connection line starts on the right side of NodeFrom and ends on the left of NodeTo
                const x1 = nodeFrom.x + 180;
                const y1 = nodeFrom.y + 24;
                const x2 = nodeTo.x;
                const y2 = nodeTo.y + 24;

                // Bezier curve calculations
                const dx = Math.abs(x2 - x1) * 0.5;
                const pathStr = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;

                const pathIsRunning = nodeFrom.status === 'success' && nodeTo.status === 'running';
                const pathIsSuccess = nodeFrom.status === 'success' && nodeTo.status === 'success';

                return (
                  <g key={`${conn.from}-${conn.to}-${idx}`}>
                    <path
                      d={pathStr}
                      fill="none"
                      stroke={pathIsSuccess ? '#37ea9e' : pathIsRunning ? '#1cd3a3' : 'rgba(255, 255, 255, 0.08)'}
                      strokeWidth={pathIsSuccess || pathIsRunning ? '2.5' : '1.5'}
                      className="transition-all duration-300"
                    />
                    {(pathIsRunning || isRunning && nodeFrom.status === 'running') && (
                      <circle r="4" fill="#37ea9e" className="animate-ping">
                        <animateMotion dur="1.5s" repeatCount="indefinite" path={pathStr} />
                      </circle>
                    )}
                  </g>
                );
              })}
            </svg>

            {/* Draggable Node Cards */}
            {nodes.map((n) => (
              <div
                key={n.id}
                onMouseDown={(e) => handleMouseDown(n.id, e)}
                style={{ left: `${n.x}px`, top: `${n.y}px` }}
                className={`absolute w-[180px] p-3 rounded-xl border glass-card text-xs flex flex-col justify-between shadow-md cursor-grab z-10 select-none ${
                  n.status === 'running' 
                    ? 'border-brand-primary shadow-emerald-500/20' 
                    : n.status === 'success' 
                    ? 'border-brand-accent shadow-teal-500/20' 
                    : 'border-brand-darkgray'
                }`}
              >
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className={`text-[8px] px-1.5 py-0.5 rounded font-bold uppercase ${
                      n.type === 'trigger' 
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                        : n.type === 'action'
                        ? 'bg-teal-50 text-teal-700 border border-teal-200'
                        : 'bg-sky-50 text-sky-700 border border-sky-200'
                    }`}>
                      {n.type}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteNode(n.id);
                      }}
                      className="text-brand-gray/60 hover:text-red-400 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="font-semibold text-white leading-tight">{n.name}</p>
                </div>

                {/* Connection point circles */}
                <div className="flex items-center justify-between mt-3 text-[10px] text-brand-gray/60 border-t border-brand-darkgray/30 pt-2">
                  <div className="flex items-center gap-1">
                    <div className={`w-1.5 h-1.5 rounded-full ${
                      n.status === 'success' ? 'bg-brand-accent animate-ping' : 'bg-brand-gray/40'
                    }`} />
                    <span>In</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span>Out</span>
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-gray/40" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Output Console Logs */}
      <div className="mt-6 bg-[#03050c] border border-brand-darkgray rounded-xl p-4">
        <div className="flex items-center gap-2 mb-3 text-xs font-bold uppercase tracking-wider text-brand-gray pb-2 border-b border-brand-darkgray/40">
          <Terminal className="w-4 h-4 text-brand-primary" /> Execution Console
        </div>
        <div className="space-y-1.5 font-mono text-xs text-brand-gray max-h-[120px] overflow-y-auto">
          {logs.map((log, index) => (
            <div 
              key={index}
              className={log.includes('SUCCESS') ? 'text-brand-accent' : log.includes('Executing') || log.includes('Dispatching') ? 'text-brand-primary' : ''}
            >
              {log}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
