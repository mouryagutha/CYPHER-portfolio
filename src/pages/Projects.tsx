import React from 'react';
import { motion } from 'framer-motion';
import TerminalWindow from '../components/TerminalWindow';
import { Typewriter } from 'react-simple-typewriter';
import { ExternalLink, Github, Search, Database, Award, Lock, Fish, Network } from 'lucide-react';

const projects = [
  {
    title: "OSINT Intelligence Toolkit",
    description: "Comprehensive Open Source Intelligence gathering framework for reconnaissance, social media analysis, and digital footprint assessment.",
    tech: ["Python", "Selenium", "APIs", "MongoDB", "React", "D3.js"],
    features: [
      "Social media intelligence gathering",
      "Domain and subdomain enumeration",
      "Email harvesting and validation",
      "Interactive data visualization",
      "Automated report generation",
      "Dark web monitoring"
    ],
    status: "Active Development",
    github: "https://github.com/mourya/osint-toolkit",
    demo: "https://osint.mourya.dev",
    icon: Search,
    color: "neon-cyan"
  },
  {
    title: "DValidate - Blockchain Certificate Validator",
    description: "Decentralized certificate validation system using blockchain technology for tamper-proof credential verification and academic integrity. Built with Next.js for optimal performance and SEO.",
    tech: ["Next.js", "TypeScript", "Web3.js", "Solidity", "Ethereum", "Vercel"],
    features: [
      "Smart contract validation",
      "IPFS document storage",
      "QR code verification system",
      "Next.js optimized with Inter font",
      "Server-side rendering for fast load times",
      "Vercel deployment ready"
    ],
    status: "Beta Testing",
    github: "https://github.com/mouryagutha/Dvalidate.git",
    demo: "http://localhost:3000",
    icon: Database,
    color: "neon-blue"
  },
  {
    title: "TryHackMe Writeups & Labs",
    description: "Comprehensive collection of completed cybersecurity challenges and walkthroughs covering reconnaissance, vulnerability analysis, exploitation frameworks, and threat intelligence models.",
    tech: ["Metasploit", "SQL Injection", "OSINT", "Threat Intelligence", "CTF"],
    features: [
      "Passive Reconnaissance (whois, nslookup, dig)",
      "Vulnerabilities 101 & CVE databases",
      "Metasploit Framework exploitation",
      "SQL Injection detection and exploitation",
      "Cyber Kill Chain & Unified Kill Chain analysis",
      "Diamond Model & Pyramid of Pain frameworks"
    ],
    status: "Ongoing",
    github: "https://github.com/mourya/thm-writeups",
    demo: "https://tryhackme.com/p/mouryakumar?tab=completed-rooms",
    icon: Award,
    color: "yellow-500"
  },
  {
    title: "Secure Communication Platform",
    description: "End-to-end encrypted messaging platform with advanced security features, perfect for sensitive communications and privacy-focused users.",
    tech: ["Node.js", "Socket.io", "AES-256", "RSA", "React", "MongoDB"],
    features: [
      "End-to-end encryption",
      "Perfect forward secrecy",
      "Self-destructing messages",
      "Anonymous user support",
      "File encryption and sharing",
      "Security audit logging"
    ],
    status: "Development",
    github: "https://github.com/mourya/secure-chat",
    demo: "https://secure-chat.mourya.dev",
    icon: Lock,
    color: "purple-400"
  },
  {
    title: "Zphisher - Phishing Attack Tool",
    description: "A beginner-friendly automated phishing tool with 30+ templates for educational purposes. Demonstrates how phishing attacks work in controlled environments with multiple tunneling options.",
    tech: ["Bash", "PHP", "HTML/CSS", "Cloudflared", "LocalXpose", "Docker"],
    features: [
      "30+ latest login page templates",
      "Multiple tunneling options (Localhost, Cloudflared, LocalXpose)",
      "Mask URL support for stealth",
      "Docker container support",
      "Beginner-friendly interface",
      "Educational phishing demonstrations"
    ],
    status: "Educational Use",
    github: "https://github.com/mouryagutha/zphisher_attack.git",
    demo: "#",
    icon: Fish,
    color: "neon-red"
  },
  {
    title: "Network Intrusion Detection and Response",
    description: "Comprehensive IDS lab environment using Snort for real-time network monitoring, intrusion detection, and incident response. Features virtualized network with attack simulation and traffic analysis.",
    tech: ["Snort", "Wireshark", "Metasploit", "VirtualBox", "Ubuntu", "Kali Linux"],
    features: [
      "Snort IDS configuration and monitoring",
      "Real-time network traffic analysis with Wireshark",
      "Simulated attack scenarios using Metasploit",
      "Automated intrusion detection and alerting",
      "Incident response with iptables firewall rules",
      "Complete virtualized lab environment setup"
    ],
    status: "Active Development",
    github: "https://github.com/mouryagutha/Network-Intrusion-Detection-and-Response.git",
    demo: "#",
    icon: Network,
    color: "neon-cyan"
  }
];

const Projects: React.FC = () => {
  return (
    <div className="min-h-screen pt-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12 text-center"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-matrix-green mb-4">
            ./projects
          </h1>
          <div className="text-xl text-gray-300 h-8">
            <Typewriter
              words={['Cybersecurity tools and research projects', 'Open source security solutions', 'Educational hacking laboratories']}
              loop={true}
              cursor
              cursorStyle='█'
              typeSpeed={50}
              deleteSpeed={30}
              delaySpeed={2000}
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mb-8"
        >
          <TerminalWindow title="project_list.log">
            <div className="space-y-2 text-sm">
              <div>
                <span className="text-matrix-green">$</span> ls -la ~/projects/
              </div>
              <div className="text-gray-400 pl-4">
                Loading cybersecurity projects and tools...
              </div>
              <div className="text-matrix-green pl-4">
                Found {projects.length} active projects
              </div>
            </div>
          </TerminalWindow>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 1 }}
                whileHover={{ 
                  scale: 1.02,
                  y: -5
                }}
                className="transition-all duration-300"
              >
                <TerminalWindow title={`${project.title.toLowerCase().replace(/\s+/g, '_')}.exe`}>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Icon className={`w-5 h-5 text-${project.color}`} />
                        <h3 className="text-lg font-semibold text-matrix-green">{project.title}</h3>
                      </div>
                      <div className="flex space-x-2">
                        <motion.a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1 text-gray-400 hover:text-matrix-green transition-colors"
                          whileHover={{ scale: 1.2 }}
                        >
                          <Github size={16} />
                        </motion.a>
                        <motion.a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1 text-gray-400 hover:text-matrix-green transition-colors"
                          whileHover={{ scale: 1.2 }}
                        >
                          <ExternalLink size={16} />
                        </motion.a>
                      </div>
                    </div>

                    <p className="text-gray-300 text-sm leading-relaxed">{project.description}</p>

                    <div className="space-y-3">
                      <div className="text-matrix-green text-sm font-medium">Key Features:</div>
                      <div className="grid grid-cols-1 gap-1">
                        {project.features.map((feature, idx) => (
                          <motion.div
                            key={feature}
                            className="text-xs text-gray-400 flex items-center space-x-2"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: (index * 0.1) + (idx * 0.05) + 1.5 }}
                          >
                            <span className="text-matrix-green">▸</span>
                            <span>{feature}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-matrix-green/20">
                      <div className="flex flex-wrap gap-1">
                        {project.tech.map((tech) => (
                          <motion.span
                            key={tech}
                            className="px-2 py-1 text-xs bg-matrix-green/20 text-matrix-green rounded border border-matrix-green/30"
                            whileHover={{ 
                              backgroundColor: "rgba(0, 255, 65, 0.3)",
                              scale: 1.05
                            }}
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                      <div className={`text-xs px-2 py-1 rounded ${
                        project.status === 'Production' 
                          ? 'bg-matrix-green/20 text-matrix-green' 
                          : project.status === 'Beta Testing' || project.status === 'Beta'
                          ? 'bg-yellow-500/20 text-yellow-500'
                          : project.status === 'Educational Use'
                          ? 'bg-purple-500/20 text-purple-400'
                          : 'bg-blue-500/20 text-blue-400'
                      }`}>
                        {project.status}
                      </div>
                    </div>
                  </div>
                </TerminalWindow>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="mt-12 text-center"
        >
          <TerminalWindow title="github_stats.sh">
            <div className="space-y-4">
              <div className="text-matrix-green text-sm">
                <span className="text-matrix-green">$</span> ./get_github_stats.sh
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <motion.div whileHover={{ scale: 1.1 }} className="space-y-2">
                  <div className="text-2xl font-bold text-matrix-green">20+</div>
                  <div className="text-xs text-gray-400">Public Repos</div>
                </motion.div>
                <motion.div whileHover={{ scale: 1.1 }} className="space-y-2">
                  <div className="text-2xl font-bold text-neon-cyan">500+</div>
                  <div className="text-xs text-gray-400">Commits</div>
                </motion.div>
                <motion.div whileHover={{ scale: 1.1 }} className="space-y-2">
                  <div className="text-2xl font-bold text-yellow-500">50+</div>
                  <div className="text-xs text-gray-400">Stars Earned</div>
                </motion.div>
                <motion.div whileHover={{ scale: 1.1 }} className="space-y-2">
                  <div className="text-2xl font-bold text-neon-red">10+</div>
                  <div className="text-xs text-gray-400">Contributors</div>
                </motion.div>
              </div>
            </div>
          </TerminalWindow>
        </motion.div>
      </div>
    </div>
  );
};

export default Projects;