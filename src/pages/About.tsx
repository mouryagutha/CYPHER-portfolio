import React from 'react';
import { motion } from 'framer-motion';
import TerminalWindow from '../components/TerminalWindow';
import { Typewriter } from 'react-simple-typewriter';
import { Code, Shield, Zap, Eye, Bug, Lock, Network, Database } from 'lucide-react';

const skills = [
  { 
    category: "Programming Languages", 
    items: ["Python", "Java", "JavaScript", "C++", "PowerShell", "Bash", "SQL", "PHP"], 
    icon: Code,
    color: "matrix-green"
  },
  { 
    category: "Security Tools", 
    items: ["Nmap", "Wireshark", "Burp Suite", "Metasploit", "Aircrack-ng", "John the Ripper", "Hashcat", "Nikto"], 
    icon: Shield,
    color: "neon-cyan"
  },
  { 
    category: "Exploitation Techniques", 
    items: ["SQL Injection", "XSS", "Buffer Overflow", "Social Engineering", "Phishing", "MITM", "Privilege Escalation", "Web App Testing"], 
    icon: Bug,
    color: "neon-red"
  },
  { 
    category: "OSINT & Reconnaissance", 
    items: ["Shodan", "TheHarvester", "Maltego", "Recon-ng", "SpiderFoot", "Google Dorking", "Amass", "Subfinder"], 
    icon: Eye,
    color: "yellow-500"
  },
  { 
    category: "Digital Forensics", 
    items: ["Volatility", "Autopsy", "FTK Imager", "dd", "Sleuth Kit", "Binwalk", "Foremost", "Strings"], 
    icon: Lock,
    color: "purple-400"
  },
  { 
    category: "Networking & Infrastructure", 
    items: ["TCP/IP", "VPN", "Firewalls", "IDS/IPS", "Packet Analysis", "Network Protocols", "VLAN", "Subnetting"], 
    icon: Network,
    color: "blue-400"
  }
];

const About: React.FC = () => {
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
            <span>whoami</span>
          </h1>
          <div className="text-xl text-gray-300 h-8">
            <Typewriter
              words={['Cybersecurity enthusiast with a passion for ethical hacking', 'Digital forensics expert and penetration tester', 'Security researcher focused on vulnerability assessment']}
              loop={true}
              cursor
              cursorStyle='█'
              typeSpeed={50}
              deleteSpeed={30}
              delaySpeed={2000}
            />
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <TerminalWindow title="about.sh">
              <div className="space-y-4 text-sm">
                <div>
                  <span className="text-matrix-green">$</span> cat personal_info.txt
                </div>
                <div className="pl-4 space-y-2 text-gray-300">
                  <div>Name: Mourya</div>
                  <div>Role: Cybersecurity Specialist</div>
                  <div>Experience: 3+ years in ethical hacking</div>
                  <div>Education: B.Tech in Computer Science</div>
                  <div>Location: India</div>
                  <div>Mission: Securing digital infrastructure</div>
                  <div>Status: Always learning, always hacking</div>
                </div>
              </div>
            </TerminalWindow>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
          >
            <TerminalWindow title="mission.sh">
              <div className="space-y-4 text-sm">
                <div>
                  <span className="text-matrix-green">$</span> echo $MISSION
                </div>
                <div className="pl-4 text-gray-300">
                  I believe in the power of ethical hacking to make the digital world safer. 
                  My mission is to identify vulnerabilities before malicious actors do, 
                  helping organizations build robust defenses against cyber threats. 
                  Through continuous learning and hands-on practice, I stay ahead of 
                  emerging security challenges.
                </div>
              </div>
            </TerminalWindow>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.category}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 + 1.5 }}
                whileHover={{ 
                  scale: 1.02, 
                  boxShadow: `0 0 20px rgba(0, 255, 65, 0.3)`,
                  y: -5
                }}
                className="transition-all duration-300"
              >
                <TerminalWindow title={`skills/${skill.category.toLowerCase().replace(/\s+/g, '_')}.json`}>
                  <div className="space-y-3">
                    <div className={`flex items-center space-x-2 text-${skill.color}`}>
                      <Icon size={16} />
                      <span className="font-semibold text-sm">{skill.category}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {skill.items.map((item, idx) => (
                        <motion.div
                          key={item}
                          className="text-xs bg-gray-terminal/30 px-2 py-1 rounded border border-matrix-green/20 hover:border-matrix-green/50 transition-colors"
                          whileHover={{ 
                            backgroundColor: "rgba(0, 255, 65, 0.1)",
                            scale: 1.05
                          }}
                        >
                          {item}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </TerminalWindow>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="mt-12 text-center"
        >
          <TerminalWindow title="stats.log">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="space-y-2"
              >
                <div className="text-3xl font-bold text-matrix-green">50+</div>
                <div className="text-xs text-gray-400">Vulnerabilities Found</div>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="space-y-2"
              >
                <div className="text-3xl font-bold text-neon-cyan">25+</div>
                <div className="text-xs text-gray-400">CTF Competitions</div>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="space-y-2"
              >
                <div className="text-3xl font-bold text-yellow-500">100+</div>
                <div className="text-xs text-gray-400">Hours of Training</div>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="space-y-2"
              >
                <div className="text-3xl font-bold text-neon-red">15+</div>
                <div className="text-xs text-gray-400">Security Projects</div>
              </motion.div>
            </div>
          </TerminalWindow>
        </motion.div>
      </div>
    </div>
  );
};

export default About;