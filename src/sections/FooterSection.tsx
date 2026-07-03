import { useState } from 'react';
import type { FormEvent } from 'react';
import { Mail, Code2, Terminal } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import ContactButton from '../components/ContactButton';

const GithubIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 8 18v4"></path>
  </svg>
);

const LinkedinIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

export default function FooterSection() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    
    const formData = new FormData(e.currentTarget);
    // Note: The user will need to replace this with their actual Web3Forms access key
    formData.append("access_key", "YOUR_ACCESS_KEY_HERE");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setStatus('success');
        (e.target as HTMLFormElement).reset();
      } else {
        console.error("Error submitting form", data);
        setStatus('error');
      }
    } catch (err) {
      console.error("Error submitting form", err);
      setStatus('error');
    }
  };

  return (
    <footer id="contact" className="bg-[#080808] border-t border-white/5 py-20 px-5 sm:px-8 md:px-10 relative z-20">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between gap-16 lg:gap-8">
        
        {/* Left Side: Text & Socials */}
        <div className="flex flex-col gap-8 lg:w-1/2">
          <FadeIn delay={0} y={30}>
            <h2 
              className="hero-heading font-black uppercase tracking-tight leading-none"
              style={{ fontSize: 'clamp(3rem, 8vw, 100px)' }}
            >
              Let&apos;s Talk
            </h2>
            <p className="text-[#D7E2EA] opacity-70 font-light mt-4 max-w-md" style={{ fontSize: 'clamp(1rem, 1.5vw, 1.25rem)' }}>
              Whether you have a question, a project in mind, or just want to say hi, I&apos;ll try my best to get back to you!
            </p>
          </FadeIn>

          <FadeIn delay={0.2} y={30}>
            <div className="flex flex-col gap-6 mt-4">
              <h3 className="text-white font-medium uppercase tracking-widest text-sm">Find me on</h3>
              <div className="flex flex-wrap gap-4">
                <a href="https://linkedin.com/in/harshdixit1612" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="p-4 rounded-full bg-white/5 hover:bg-white/10 text-[#D7E2EA] transition-colors">
                  <LinkedinIcon size={24} />
                </a>
                <a href="https://github.com/harshdixit1612" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="p-4 rounded-full bg-white/5 hover:bg-white/10 text-[#D7E2EA] transition-colors">
                  <GithubIcon size={24} />
                </a>
                <a href="https://leetcode.com/u/harshdixit1612" target="_blank" rel="noopener noreferrer" aria-label="LeetCode" className="p-4 rounded-full bg-white/5 hover:bg-white/10 text-[#D7E2EA] transition-colors" title="LeetCode">
                  <Code2 size={24} />
                </a>
                <a href="https://auth.geeksforgeeks.org/user/harshdixit1612" target="_blank" rel="noopener noreferrer" aria-label="GeeksforGeeks" className="p-4 rounded-full bg-white/5 hover:bg-white/10 text-[#D7E2EA] transition-colors" title="GeeksforGeeks">
                  <Terminal size={24} />
                </a>
                <a href="mailto:harshdixit1612@gmail.com" aria-label="Email" className="p-4 rounded-full bg-white/5 hover:bg-white/10 text-[#D7E2EA] transition-colors">
                  <Mail size={24} />
                </a>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Right Side: Contact Form */}
        <div className="lg:w-[45%]">
          <FadeIn delay={0.3} y={30} className="bg-[#0C0C0C] p-8 sm:p-10 rounded-[40px] border border-white/5 shadow-2xl">
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-[#D7E2EA] uppercase tracking-widest text-xs font-medium ml-2">Name</label>
                <input 
                  type="text" 
                  name="name" 
                  id="name"
                  required
                  placeholder="John Doe"
                  className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder-white/30 focus:outline-none focus:border-white/30 transition-colors"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-[#D7E2EA] uppercase tracking-widest text-xs font-medium ml-2">Email</label>
                <input 
                  type="email" 
                  name="email" 
                  id="email"
                  required
                  placeholder="john@example.com"
                  className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder-white/30 focus:outline-none focus:border-white/30 transition-colors"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-[#D7E2EA] uppercase tracking-widest text-xs font-medium ml-2">Message</label>
                <textarea 
                  name="message" 
                  id="message"
                  required
                  rows={4}
                  placeholder="Your message..."
                  className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder-white/30 focus:outline-none focus:border-white/30 transition-colors resize-none"
                />
              </div>

              <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                <ContactButton type="submit" disabled={status === 'submitting'}>
                  {status === 'submitting' ? 'Sending...' : 'Send Message'}
                </ContactButton>

                {status === 'success' && (
                  <p className="text-green-400 text-sm font-medium">Message sent successfully!</p>
                )}
                {status === 'error' && (
                  <p className="text-red-400 text-sm font-medium">Failed to send. Please try again.</p>
                )}
              </div>
            </form>
          </FadeIn>
        </div>

      </div>
      
      {/* Copyright Bar */}
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-white/40 text-sm font-light uppercase tracking-wider">
        <p>&copy; {new Date().getFullYear()} Harsh Dixit. All rights reserved.</p>
        <p>Built with React & Tailwind</p>
      </div>
    </footer>
  );
}
