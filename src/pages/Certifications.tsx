import React from 'react';
import { motion } from 'framer-motion';
import TerminalWindow from '../components/TerminalWindow';
import { Typewriter } from 'react-simple-typewriter';
import { Award, Shield, Network, Code, Eye, Lock, Download, ExternalLink } from 'lucide-react';

const certifications = [
  {
    name: "Certified Ethical Hacker (CEH)",
    issuer: "EC-Council",
    date: "2023-09-15",
    credentialId: "ECC4829517394",
    status: "Active",
    validUntil: "2026-09-15",
    skills: ["Penetration Testing", "Vulnerability Assessment", "Ethical Hacking", "Network Security"],
    icon: Shield,
    color: "matrix-green",
    badgeUrl: "/badges/ceh-badge.png",
    verifyUrl: "https://aspen.eccouncil.org/VerifyBadge?type=certification&a=xyz"
  },
  {
    name: "Cisco Certified Network Associate (CCNA)",
    issuer: "Cisco",
    date: "2023-06-20",  
    credentialId: "CSCO14789562",
    status: "Active",
    validUntil: "2026-06-20",
    skills: ["Network Security", "Routing & Switching", "Network Troubleshooting", "Infrastructure"],
    icon: Network,
    color: "blue-400",
    badgeUrl: "/badges/ccna-badge.png",
    verifyUrl: "https://www.credly.com/badges/xyz"
  },
  {
    name: "Ethical Hacker Expert (EHE)",
    issuer: "Mile2",
    date: "2023-03-10",
    credentialId: "M2-EHE-2023-4473",
    status: "Active", 
    validUntil: "2025-03-10",
    skills: ["Advanced Penetration Testing", "Exploit Development", "Red Team Operations", "Social Engineering"],
    icon: Code,
    color: "neon-red",
    badgeUrl: "/badges/ehe-badge.png",
    verifyUrl: "https://mile2.com/verify/xyz"
  },
  {
    name: "CompTIA Security+",
    issuer: "CompTIA",
    date: "2022-11-28",
    credentialId: "COMP001928374",
    status: "Active",
    validUntil: "2025-11-28", 
    skills: ["Security Fundamentals", "Risk Management", "Cryptography", "Incident Response"],
    icon: Lock,
    color: "yellow-500",
    badgeUrl: "/badges/security-plus-badge.png",
    verifyUrl: "https://www.credly.com/badges/xyz"
  },
  {
    name: "OSINT Professional Certification",
    issuer: "SANS",
    date: "2023-01-15",
    credentialId: "SANS-OSINT-7749",
    status: "Active",
    validUntil: "2025-01-15",
    skills: ["Open Source Intelligence", "Digital Investigation", "Information Gathering", "Social Media Analysis"],
    icon: Eye,
    color: "purple-400",
    badgeUrl: "/badges/osint-badge.png",
    verifyUrl: "https://www.credly.com/badges/xyz"
  },
  {
    name: "Certified Information Systems Auditor (CISA)",
    issuer: "ISACA",
    date: "2023-12-01",
    credentialId: "ISACA-9847362",
    status: "Pending Renewal",
    validUntil: "2026-12-01",
    skills: ["IT Auditing", "Risk Assessment", "Governance", "Compliance"],
    icon: Award,
    color: "orange-400",
    badgeUrl: "/badges/cisa-badge.png",
    verifyUrl: "https://www.isaca.org/credentialing/verify-a-certification"
  }
];

const achievements = [
  { title: "TryHackMe Top 1%", value: "Global Ranking", icon: "🏆" },
  { title: "Bug Bounty Hunter", value: "15+ Vulnerabilities", icon: "🐛" },
  { title: "CTF Competitions", value: "25+ Participated", icon: "🚩" },
  { title: "Security Training", value: "200+ Hours", icon: "📚" }
];

const Certifications: React.FC = () => {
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
            ./certifications
          </h1>
          <div className="text-xl text-gray-300 h-8">
            <Typewriter
              words={['Professional cybersecurity credentials', 'Industry-recognized certifications', 'Continuous learning and skill development']}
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
          <TerminalWindow title="verify_credentials.sh">
            <div className="space-y-2 text-sm">
              <div>
                <span className="text-matrix-green">$</span> ./verify_credentials.sh --all
              </div>
              <div className="text-gray-400 pl-4">
                Verifying professional certifications...
              </div>
              <div className="text-matrix-green pl-4">
                ✓ All credentials verified and active
              </div>
              <div className="text-neon-cyan pl-4">
                ✓ {certifications.filter(cert => cert.status === 'Active').length} active certifications found
              </div>
            </div>
          </TerminalWindow>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {certifications.map((cert, index) => {
            const Icon = cert.icon;
            return (
              <motion.div
                key={cert.credentialId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 1 }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="transition-all duration-300"
              >
                <TerminalWindow title={`${cert.name.toLowerCase().replace(/[^a-z0-9]/g, '_')}.cert`}>
                  <div className="space-y-4">
                    {/* Certificate Header */}
                    <div className="flex items-center justify-between border-b border-matrix-green/20 pb-3">
                      <div className="flex items-center space-x-3">
                        <motion.div 
                          className={`p-2 rounded-lg bg-${cert.color}/20 border border-${cert.color}/30`}
                          whileHover={{ rotate: 5, scale: 1.1 }}
                        >
                          <Icon className={`w-6 h-6 text-${cert.color}`} />
                        </motion.div>
                        <div>
                          <h3 className="font-semibold text-matrix-green text-sm">{cert.name}</h3>
                          <p className="text-xs text-gray-400">{cert.issuer}</p>
                        </div>
                      </div>
                      <div className={`px-2 py-1 text-xs rounded ${
                        cert.status === 'Active' 
                          ? 'bg-matrix-green/20 text-matrix-green border border-matrix-green/30' 
                          : 'bg-yellow-500/20 text-yellow-500 border border-yellow-500/30'
                      }`}>
                        {cert.status}
                      </div>
                    </div>

                    {/* Certificate Details */}
                    <div className="space-y-3 text-xs">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <span className="text-gray-400">Issued:</span>
                          <div className="text-matrix-green font-mono">{new Date(cert.date).toLocaleDateString()}</div>
                        </div>
                        <div>
                          <span className="text-gray-400">Valid Until:</span>
                          <div className="text-matrix-green font-mono">{new Date(cert.validUntil).toLocaleDateString()}</div>
                        </div>
                      </div>

                      <div>
                        <span className="text-gray-400">Credential ID:</span>
                        <div className="text-matrix-green font-mono text-xs bg-gray-terminal/20 p-1 rounded mt-1">
                          {cert.credentialId}
                        </div>
                      </div>

                      <div>
                        <span className="text-gray-400">Core Skills:</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {cert.skills.map((skill) => (
                            <motion.span
                              key={skill}
                              className="px-2 py-1 bg-gray-terminal/30 text-gray-300 rounded border border-matrix-green/20 text-xs"
                              whileHover={{ 
                                backgroundColor: "rgba(0, 255, 65, 0.1)",
                                scale: 1.05
                              }}
                            >
                              {skill}
                            </motion.span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Certificate Actions */}
                    <div className="pt-3 border-t border-matrix-green/20 flex space-x-2">
                      <motion.button
                        className="flex-1 py-2 text-xs border border-matrix-green/30 text-matrix-green rounded hover:bg-matrix-green/10 transition-colors flex items-center justify-center space-x-1"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <ExternalLink size={12} />
                        <span>Verify</span>
                      </motion.button>
                      <motion.button
                        className="flex-1 py-2 text-xs border border-neon-cyan/30 text-neon-cyan rounded hover:bg-neon-cyan/10 transition-colors flex items-center justify-center space-x-1"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Download size={12} />
                        <span>Badge</span>
                      </motion.button>
                    </div>
                  </div>
                </TerminalWindow>
              </motion.div>
            );
          })}
        </div>

        {/* Achievements Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="mb-12"
        >
          <TerminalWindow title="achievements.log">
            <div className="space-y-4">
              <div className="text-sm">
                <span className="text-matrix-green">$</span> cat achievements.txt
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={achievement.title}
                    className="text-center space-y-2 p-3 bg-gray-terminal/20 rounded border border-matrix-green/20 hover:border-matrix-green/50 transition-colors"
                    whileHover={{ scale: 1.05, y: -2 }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2.5 + index * 0.1 }}
                  >
                    <div className="text-2xl">{achievement.icon}</div>
                    <div className="text-matrix-green font-semibold text-sm">{achievement.title}</div>
                    <div className="text-gray-400 text-xs">{achievement.value}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </TerminalWindow>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3 }}
          className="text-center"
        >
          <TerminalWindow title="continuous_learning.txt">
            <div className="text-center space-y-4">
              <p className="text-matrix-green">
                The cybersecurity landscape is constantly evolving.
              </p>
              <p className="text-gray-300 text-sm">
                I believe in continuous learning and regularly update my skills through training, 
                conferences, and hands-on practice. Currently pursuing advanced certifications 
                in cloud security and threat hunting.
              </p>
              <div className="flex justify-center space-x-6 pt-4">
                <motion.div
                  className="text-center"
                  whileHover={{ scale: 1.1 }}
                >
                  <div className="text-2xl font-bold text-matrix-green">{certifications.length}</div>
                  <div className="text-xs text-gray-400">Active Certifications</div>
                </motion.div>
                <motion.div
                  className="text-center"
                  whileHover={{ scale: 1.1 }}
                >
                  <div className="text-2xl font-bold text-neon-cyan">200+</div>
                  <div className="text-xs text-gray-400">Training Hours/Year</div>
                </motion.div>
                <motion.div
                  className="text-center"
                  whileHover={{ scale: 1.1 }}
                >
                  <div className="text-2xl font-bold text-yellow-500">25+</div>
                  <div className="text-xs text-gray-400">CTF Competitions</div>
                </motion.div>
              </div>
            </div>
          </TerminalWindow>
        </motion.div>
      </div>
    </div>
  );
};

export default Certifications;