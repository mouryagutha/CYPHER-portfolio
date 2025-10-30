import React from 'react';
import { motion } from 'framer-motion';
import TerminalWindow from '../components/TerminalWindow';
import { Typewriter } from 'react-simple-typewriter';
import { Calendar, Clock, Tag, ExternalLink, Eye, ThumbsUp } from 'lucide-react';

const blogPosts = [
  {
    title: "CVE-2024-0132: Critical RCE in Popular CMS Platform",
    date: "2024-01-20",
    readTime: "15 min",
    tags: ["CVE Analysis", "RCE", "Web Security", "Vulnerability Research"],
    excerpt: "Deep dive analysis of a critical remote code execution vulnerability discovered in a widely-used content management system. This post covers the technical details of the vulnerability, proof-of-concept development, and comprehensive remediation strategies.",
    slug: "cve-2024-0132-critical-rce-analysis",
    featured: true,
    views: 2847,
    likes: 156
  },
  {
    title: "Advanced SQL Injection Techniques: Beyond Basic Payloads",
    date: "2024-01-15",
    readTime: "18 min",
    tags: ["SQL Injection", "Web Security", "Penetration Testing", "Database Security"],
    excerpt: "Comprehensive guide to advanced SQL injection techniques including blind SQLi, time-based attacks, and second-order injections. Covers detection methods, exploitation techniques, and prevention strategies with real-world examples.",
    slug: "advanced-sql-injection-techniques",
    featured: true,
    views: 3421,
    likes: 203
  },
  {
    title: "OSINT Mastery: Advanced Reconnaissance Techniques",
    date: "2024-01-10",
    readTime: "22 min",
    tags: ["OSINT", "Reconnaissance", "Information Gathering", "Social Engineering"],
    excerpt: "Master the art of Open Source Intelligence gathering with advanced techniques for passive reconnaissance. Learn how to gather intelligence without touching the target using cutting-edge OSINT tools and methodologies.",
    slug: "osint-mastery-advanced-reconnaissance",
    featured: false,
    views: 1923,
    likes: 89
  },
  {
    title: "Building Custom Exploits: Buffer Overflow to Shell",
    date: "2024-01-05",
    readTime: "25 min",
    tags: ["Exploit Development", "Buffer Overflow", "Assembly", "Reverse Engineering"],
    excerpt: "Step-by-step tutorial on developing custom exploits for buffer overflow vulnerabilities. Covers shellcode development, bad character analysis, exploit chaining, and bypassing modern security protections like ASLR and DEP.",
    slug: "custom-exploit-development-buffer-overflow",
    featured: true,
    views: 2156,
    likes: 134
  },
  {
    title: "Digital Forensics: Analyzing Malware Communication",
    date: "2023-12-28",
    readTime: "16 min",
    tags: ["Digital Forensics", "Malware Analysis", "Network Security", "Incident Response"],
    excerpt: "Learn advanced techniques for analyzing malware communication patterns using network forensics tools. Covers C2 traffic analysis, data exfiltration detection, and malware family attribution through network artifacts.",
    slug: "digital-forensics-malware-communication",
    featured: false,
    views: 1654,
    likes: 78
  },
  {
    title: "Red Team Operations: Advanced Persistence Techniques",
    date: "2023-12-20",
    readTime: "20 min",
    tags: ["Red Team", "Persistence", "Post-Exploitation", "Windows Security"],
    excerpt: "Explore advanced persistence techniques used in red team operations. Covers registry manipulation, service creation, scheduled tasks, and stealthy backdoor implementation for maintaining long-term access.",
    slug: "red-team-advanced-persistence",
    featured: false,
    views: 2789,
    likes: 167
  },
  {
    title: "Blockchain Security: Smart Contract Vulnerabilities",
    date: "2023-12-15",
    readTime: "14 min",
    tags: ["Blockchain", "Smart Contracts", "Solidity", "DeFi Security"],
    excerpt: "Comprehensive analysis of common smart contract vulnerabilities including reentrancy attacks, integer overflows, and access control issues. Includes practical examples and secure coding practices for Solidity developers.",
    slug: "blockchain-smart-contract-vulnerabilities",
    featured: true,
    views: 1876,
    likes: 92
  },
  {
    title: "Mobile App Security: Android Penetration Testing",
    date: "2023-12-10",
    readTime: "19 min",
    tags: ["Mobile Security", "Android", "Penetration Testing", "Reverse Engineering"],
    excerpt: "Complete guide to Android application security testing. Covers static and dynamic analysis, reverse engineering techniques, and common vulnerabilities in mobile applications with hands-on examples.",
    slug: "android-penetration-testing-guide",
    featured: false,
    views: 2234,
    likes: 118
  }
];

const Blog: React.FC = () => {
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
            ./blog
          </h1>
          <div className="text-xl text-gray-300 h-8">
            <Typewriter
              words={['Cybersecurity research and analysis', 'Vulnerability research and CVE analysis', 'Ethical hacking tutorials and guides']}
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
          <TerminalWindow title="recent_posts.log">
            <div className="space-y-2 text-sm">
              <div>
                <span className="text-matrix-green">$</span> tail -f cybersec_blog.log
              </div>
              <div className="text-gray-400 pl-4">
                Loading latest cybersecurity insights and research...
              </div>
              <div className="text-matrix-green pl-4">
                Found {blogPosts.length} published articles
              </div>
            </div>
          </TerminalWindow>
        </motion.div>

        <div className="grid gap-6">
          {blogPosts.map((post, index) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 + 1 }}
              whileHover={{ scale: 1.01, y: -2 }}
              className="transition-all duration-300"
            >
              <TerminalWindow title={`${post.slug}.md`}>
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        {post.featured && (
                          <motion.span 
                            className="px-2 py-1 text-xs bg-matrix-green/20 text-matrix-green rounded border border-matrix-green/30"
                            animate={{ opacity: [0.7, 1, 0.7] }}
                            transition={{ duration: 2, repeat: Infinity }}
                          >
                            FEATURED
                          </motion.span>
                        )}
                        <h3 className="text-lg font-semibold text-matrix-green hover:text-terminal-green transition-colors cursor-pointer">
                          {post.title}
                        </h3>
                      </div>
                      
                      <p className="text-gray-300 text-sm mb-3 leading-relaxed">{post.excerpt}</p>
                      
                      <div className="flex items-center space-x-4 text-xs text-gray-400 mb-3">
                        <div className="flex items-center space-x-1">
                          <Calendar size={12} />
                          <span>{new Date(post.date).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock size={12} />
                          <span>{post.readTime}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Eye size={12} />
                          <span>{post.views.toLocaleString()} views</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <ThumbsUp size={12} />
                          <span>{post.likes} likes</span>
                        </div>
                      </div>
                    </div>
                    
                    <motion.button
                      className="ml-4 p-2 text-gray-400 hover:text-matrix-green transition-colors"
                      whileHover={{ scale: 1.2, rotate: 5 }}
                    >
                      <ExternalLink size={16} />
                    </motion.button>
                  </div>

                  <div className="flex flex-wrap gap-1 pt-2 border-t border-matrix-green/20">
                    {post.tags.map((tag) => (
                      <motion.span
                        key={tag}
                        className="flex items-center space-x-1 px-2 py-1 text-xs bg-gray-terminal/30 text-gray-400 rounded border border-matrix-green/20 hover:border-matrix-green/50 transition-colors cursor-pointer"
                        whileHover={{ 
                          backgroundColor: "rgba(0, 255, 65, 0.1)",
                          scale: 1.05
                        }}
                      >
                        <Tag size={10} />
                        <span>{tag}</span>
                      </motion.span>
                    ))}
                  </div>
                </div>
              </TerminalWindow>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="mt-12"
        >
          <TerminalWindow title="blog_stats.json">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <motion.div whileHover={{ scale: 1.1 }} className="space-y-2">
                <div className="text-3xl font-bold text-matrix-green">
                  {blogPosts.length}
                </div>
                <div className="text-xs text-gray-400">Published Articles</div>
              </motion.div>
              <motion.div whileHover={{ scale: 1.1 }} className="space-y-2">
                <div className="text-3xl font-bold text-neon-cyan">
                  {blogPosts.reduce((sum, post) => sum + post.views, 0).toLocaleString()}
                </div>
                <div className="text-xs text-gray-400">Total Views</div>
              </motion.div>
              <motion.div whileHover={{ scale: 1.1 }} className="space-y-2">
                <div className="text-3xl font-bold text-yellow-500">
                  {blogPosts.reduce((sum, post) => sum + post.likes, 0)}
                </div>
                <div className="text-xs text-gray-400">Total Likes</div>
              </motion.div>
              <motion.div whileHover={{ scale: 1.1 }} className="space-y-2">
                <div className="text-3xl font-bold text-neon-red">
                  {blogPosts.filter(post => post.featured).length}
                </div>
                <div className="text-xs text-gray-400">Featured Posts</div>
              </motion.div>
            </div>
          </TerminalWindow>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="mt-8 text-center"
        >
          <TerminalWindow title="subscribe.sh">
            <div className="space-y-4 text-center">
              <p className="text-matrix-green">
                Stay updated with the latest cybersecurity insights and research
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <motion.button
                  className="px-6 py-2 border border-matrix-green text-matrix-green rounded-lg hover:bg-matrix-green hover:text-black transition-all duration-300 shadow-neon"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Subscribe to Newsletter
                </motion.button>
                <motion.button
                  className="px-6 py-2 border border-neon-cyan text-neon-cyan rounded-lg hover:bg-neon-cyan hover:text-black transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  RSS Feed
                </motion.button>
              </div>
            </div>
          </TerminalWindow>
        </motion.div>
      </div>
    </div>
  );
};

export default Blog;