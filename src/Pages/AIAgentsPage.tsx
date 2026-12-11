import React from "react";
import { Link } from "react-router-dom";
import { Bot, Cpu, GitBranch, ArrowRight, Github, ExternalLink } from "lucide-react";
import { getContentByCategory } from "@/lib/content";

export const AIAgentsPage: React.FC = () => {
  const agents = getContentByCategory("ai-agents");

  return (
    <div className="container mx-auto px-4 sm:px-8 py-10 space-y-10">
      <div className="space-y-3 max-w-2xl border-b border-zinc-800/80 pb-6">
        <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-widest">
          <Bot className="h-4 w-4" />
          <span>Autonomous Systems & MCP</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-mono font-bold tracking-tight text-white">
          AI Agents Showcase
        </h1>
        <p className="text-sm sm:text-base text-zinc-400">
          Exploration of autonomous workflow orchestrators, Model Context Protocol (MCP) servers, and reflective tool-calling agents.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {agents.map((agent) => (
          <div
            key={agent.id}
            className="rounded-2xl border border-zinc-800/80 bg-zinc-900/60 p-6 space-y-5 hover:border-cyan-500/50 transition-all backdrop-blur-md flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-mono text-xl font-bold text-white">
                    {agent.title}
                  </h3>
                  <span className="text-xs font-mono text-zinc-500">
                    {agent.date}
                  </span>
                </div>
                <div className="rounded-full bg-cyan-950/80 border border-cyan-500/30 p-2.5 text-cyan-400">
                  <Cpu className="h-5 w-5" />
                </div>
              </div>

              <p className="text-sm text-zinc-300 font-sans leading-relaxed">
                {agent.summary}
              </p>

              {agent.agentCapabilities && (
                <div className="space-y-2 rounded-xl bg-zinc-950/70 p-4 border border-zinc-800/60">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 font-semibold">
                    Core Capabilities
                  </span>
                  <ul className="space-y-1.5 text-xs text-zinc-300 font-mono">
                    {agent.agentCapabilities.map((cap, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-1 h-1.5 w-1.5 rounded-full bg-cyan-400 shrink-0" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {agent.architecture && (
                <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                  <GitBranch className="h-3.5 w-3.5 text-zinc-500" />
                  <span className="line-clamp-1">{agent.architecture}</span>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between">
              <Link
                to={`/ai-agents/${agent.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-400 hover:text-cyan-300 font-semibold"
              >
                <span>Read Architecture Breakdown</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              {agent.githubUrl && (
                <a
                  href={agent.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-zinc-800 p-2 text-zinc-400 hover:text-white"
                  title="GitHub Source"
                >
                  <Github className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
