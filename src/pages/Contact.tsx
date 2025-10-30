import React, { useState } from 'react';
import { motion } from 'framer-motion';
import TerminalWindow from '../components/TerminalWindow';
import { Typewriter } from 'react-simple-typewriter';
import { Mail, Github, Linkedin, Twitter, Send, MessageSquare, Download, Shield } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission to backend/Firebase
    try {
      // In a real implementation, you would send this to your backend
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus('idle'), 5000);
    }
  };

  const handleResumeDownload = () => {
    const link = document.createElement('a');
    link.href = '/mourya_kumar_SOC_analyst.pdf';
    link.download = 'Mourya_Kumar_SOC_Analyst.pdf';
    link.click();
  };

  const socialLinks = [
    {
      name: 'Email',
      icon: Mail,
      url: 'mailto:mourya@cybersec.dev',
      username: 'mourya@cybersec.dev',
      color: 'matrix-green'
    },
    {
      name: 'GitHub',
      icon: Github,
      url: 'https://github.com/mourya',
      username: '@mourya',
      color: 'gray-300'
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      url: 'https://linkedin.com/in/mourya-cybersec',
      username: '/in/mourya-cybersec',
      color: 'blue-400'
    },
    {
      name: 'Twitter',
      icon: Twitter,
      url: 'https://twitter.com/mourya_sec',
      username: '@mourya_sec',
      color: 'neon-cyan'
    }
  ];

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
            ./contact
          </h1>
          <div className="text-xl text-gray-300 h-8">
            <Typewriter
              words={['Establishing secure communication channel...', 'Ready to discuss cybersecurity projects', 'Available for consulting and collaboration']}
              loop={true}
              cursor
              cursorStyle='█'
              typeSpeed={50}
              deleteSpeed={30}
              delaySpeed={2000}
            />
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1 }}
          >
            <TerminalWindow title="send_message.sh">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-matrix-green text-sm flex items-center space-x-2">
                    <span>$</span>
                    <span>echo "Name:" && read name</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full bg-gray-terminal/30 border border-matrix-green/30 rounded px-3 py-2 text-matrix-green focus:border-matrix-green focus:outline-none transition-colors font-mono text-sm"
                    required
                    placeholder="Enter your name..."
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-matrix-green text-sm flex items-center space-x-2">
                    <span>$</span>
                    <span>echo "Email:" && read email</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full bg-gray-terminal/30 border border-matrix-green/30 rounded px-3 py-2 text-matrix-green focus:border-matrix-green focus:outline-none transition-colors font-mono text-sm"
                    required
                    placeholder="your.email@domain.com"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-matrix-green text-sm flex items-center space-x-2">
                    <span>$</span>
                    <span>echo "Subject:" && read subject</span>
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full bg-gray-terminal/30 border border-matrix-green/30 rounded px-3 py-2 text-matrix-green focus:border-matrix-green focus:outline-none transition-colors font-mono text-sm"
                    required
                    placeholder="Collaboration opportunity / Security consultation / Other"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-matrix-green text-sm flex items-center space-x-2">
                    <span>$</span>
                    <span>cat {'>'} message.txt</span>
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={6}
                    className="w-full bg-gray-terminal/30 border border-matrix-green/30 rounded px-3 py-2 text-matrix-green focus:border-matrix-green focus:outline-none transition-colors font-mono text-sm resize-none"
                    required
                    placeholder="Type your message here..."
                  />
                </div>

                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-matrix-green text-sm bg-matrix-green/10 border border-matrix-green/30 rounded p-2"
                  >
                    ✓ Message transmitted successfully!
                  </motion.div>
                )}

                {submitStatus === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-neon-red text-sm bg-neon-red/10 border border-neon-red/30 rounded p-2"
                  >
                    ✗ Transmission failed. Please try again.
                  </motion.div>
                )}

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center space-x-2 px-6 py-3 border border-matrix-green text-matrix-green rounded-lg hover:bg-matrix-green hover:text-black transition-all duration-300 shadow-neon disabled:opacity-50 disabled:cursor-not-allowed"
                  whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current"></div>
                      <span>Transmitting...</span>
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      <span>./send_message.exe</span>
                    </>
                  )}
                </motion.button>
              </form>
            </TerminalWindow>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.2 }}
            className="space-y-6"
          >
            <TerminalWindow title="contact_info.json">
              <div className="space-y-4">
                <div className="text-sm">
                  <span className="text-matrix-green">$</span> cat contact_details.json
                </div>
                <div className="pl-4 space-y-3 text-sm">
                  <div className="text-gray-300">
                    Looking for cybersecurity expertise? Let's connect!
                  </div>
                  <div className="text-gray-400 text-xs">
                    Available for: Penetration testing, security audits, vulnerability assessments, 
                    training, consulting, and collaborative research projects.
                  </div>
                  <div className="pt-2">
                    <motion.button
                      onClick={handleResumeDownload}
                      className="flex items-center space-x-2 px-4 py-2 border border-neon-cyan text-neon-cyan rounded hover:bg-neon-cyan hover:text-black transition-all duration-300 text-sm"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Download size={14} />
                      <span>Download Resume</span>
                    </motion.button>
                  </div>
                </div>
              </div>
            </TerminalWindow>

            <TerminalWindow title="social_networks.sh">
              <div className="space-y-4">
                <div className="text-sm">
                  <span className="text-matrix-green">$</span> ./list_social_channels.sh
                </div>
                <div className="space-y-3">
                  {socialLinks.map((link, index) => {
                    const Icon = link.icon;
                    return (
                      <motion.a
                        key={link.name}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-3 p-3 bg-gray-terminal/20 rounded border border-matrix-green/20 hover:border-matrix-green/50 hover:bg-matrix-green/10 transition-all duration-300"
                        whileHover={{ scale: 1.02, x: 5 }}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 2 + index * 0.1 }}
                      >
                        <Icon className={`w-5 h-5 text-${link.color}`} />
                        <div>
                          <div className="text-matrix-green font-medium text-sm">{link.name}</div>
                          <div className="text-gray-400 text-xs">{link.username}</div>
                        </div>
                      </motion.a>
                    );
                  })}
                </div>
              </div>
            </TerminalWindow>

            <TerminalWindow title="response_time.log">
              <div className="space-y-2 text-sm">
                <div>
                  <span className="text-matrix-green">$</span> cat response_sla.txt
                </div>
                <div className="pl-4 space-y-2 text-xs text-gray-300">
                  <div className="flex justify-between">
                    <span>General Inquiries:</span>
                    <span className="text-matrix-green">24-48 hours</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Security Emergencies:</span>
                    <span className="text-neon-red">2-6 hours</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Project Consultations:</span>
                    <span className="text-blue-400">1-3 days</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Collaboration Requests:</span>
                    <span className="text-neon-cyan">12-24 hours</span>
                  </div>
                </div>
              </div>
            </TerminalWindow>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3 }}
          className="mt-12 text-center"
        >
          <TerminalWindow title="pgp_key.asc">
            <div className="space-y-4 text-center">
              <div className="flex items-center justify-center space-x-2 text-matrix-green text-sm">
                <Shield size={16} />
                <span>For secure communications, use PGP encryption</span>
              </div>
              <div className="text-xs text-gray-400 font-mono bg-gray-terminal/20 p-3 rounded border border-matrix-green/20">
                <div>-----BEGIN PGP PUBLIC KEY BLOCK-----</div>
                <div>Version: GnuPG v2.0.22 (GNU/Linux)</div>
                <div className="my-2">...</div>
                <div>mQENBF... [Key fingerprint: A1B2 C3D4 E5F6 7890]</div>
                <div>-----END PGP PUBLIC KEY BLOCK-----</div>
              </div>
              <motion.button
                className="px-4 py-2 text-xs border border-matrix-green text-matrix-green rounded hover:bg-matrix-green hover:text-black transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Download Full PGP Key
              </motion.button>
            </div>
          </TerminalWindow>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;