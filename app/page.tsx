'use client';

import React from 'react';
import { Mail, Linkedin, Github, MapPin, Terminal, Briefcase, GraduationCap, BookOpen } from 'lucide-react';
import MatrixRain from '@/components/MatrixRain';
import GlitchText from '@/components/GlitchText';
import TerminalBox from '@/components/TerminalBox';
import ProjectCard from '@/components/ProjectCard';
import SkillGrid from '@/components/SkillGrid';
import CertificationCard from '@/components/CertificationCard';
import ContactButton from '@/components/ContactButton';

type ProjectIcon = 'shield' | 'activity' | 'lock';

type Project = {
  icon: ProjectIcon;
  title: string;
  subtitle: string;
  tech: string[];
  details: string[];
  metrics: { value: string; label: string }[];
};

const projects: Project[] = [
  {
    icon: 'activity',
    title: 'IEEE AESS Challenge 3: Federated Learning Resilient to Poisoning and Malicious Updates',
    subtitle: 'DEPA Lab, CEAMLS | Morgan State University | 2026',
    tech: ['Python', 'PyTorch', 'Federated Learning', 'LSTM', 'Krum', 'Trimmed Mean', 'Docker'],
    details: [
      'Built a temporal LSTM detector that uses packet timing to find waypoint-injection attacks on drones, which the original packet features could not detect.',
      'Implemented weight-scaling and label-flipping attacks, then tested Krum, trimmed mean, and validation screening as defenses.',
      'Developed a containerized live demo with HMAC-SHA256 command authentication, covering waypoint injection, GPS spoofing, and jamming.',
    ],
    metrics: [],
  },
  {
    icon: 'lock',
    title: 'LLM Security Sandbox',
    subtitle: 'DEPA Lab, CEAMLS | Morgan State University | 2026',
    tech: ['Python', 'FastAPI', 'React', 'TypeScript', 'Docker', 'SQLite', 'Prompt Injection Testing'],
    details: [
      'Built a controlled environment for studying how an LLM interacts with a federated learning system and how attacks affect both.',
      'The LLM can only propose actions. An independent policy layer validates each one before execution and records it in a tamper-evident audit trail.',
      'Supports three modes: LLM as operator, as adversarial tester, and as the target of prompt injection.',
    ],
    metrics: [],
  },
  {
    icon: 'activity',
    title: 'Personalized Federated Learning for Anxiety-Change Detection',
    subtitle: 'PhD Research, DEPA Lab, CEAMLS | In Progress',
    tech: ['Python', 'PyTorch', 'FedAvg', 'FedRep', 'Wearable & Smartphone Data'],
    details: [
      'Studying whether personalized federated models detect weekly changes in anxiety symptoms better than one shared model, without pooling personal records.',
      'Built the labeling, leakage-check, data-audit, and model pipeline and tested it on synthetic data.',
    ],
    metrics: [],
  },
  {
    icon: 'shield',
    title: 'Learning Insight: AI Feedback for Signals and Systems',
    subtitle: 'Teaching Project | Morgan State University | In Progress',
    tech: ['Next.js', 'TypeScript', 'Supabase', 'Claude API'],
    details: [
      'Developing a self-assessment platform that gives students formative AI feedback on their reasoning, not just their final answers.',
      'Designed to show instructors class-level trends by topic, with invitation-only access and database-enforced roles.',
    ],
    metrics: [],
  },
  {
    icon: 'shield',
    title: 'HADF: Hybrid Adaptive Defense Framework for Federated Learning IoT IDS',
    subtitle: "Master's Thesis, Morgan State University | Published at IEEE/ACIS ICIS 2026",
    tech: ['Python', 'TensorFlow', 'Federated Learning', 'MITRE ATT&CK for ICS', 'N-BaIoT Dataset', 'IoT Security'],
    details: [
      'Architected HADF: a multi-layered defense system for federated learning-based IDS targeting four adversarial attack classes — label flipping, backdoor injection, Byzantine, and Sybil attacks — within simulated IoT network environments.',
      'Engineered a multi-layered ML security architecture combining anomaly-based client scoring, Byzantine-robust gradient aggregation, and calibrated differential privacy, directly addressing critical research gaps in real-time poisoning detection under IoT resource constraints.',
      'Designed, implemented, and defended the framework, evaluating it against all four attack classes across simulated IoT network environments.',
    ],
    metrics: [],
  },
];

const skillCategories = [
  {
    name: 'AI/ML Security',
    skills: ['Adversarial ML', 'Data Poisoning Defense', 'Federated Learning Security', 'LLM Security', 'Prompt Injection Testing', 'Anomaly Detection', 'Byzantine-Fault Tolerance', 'Differential Privacy'],
  },
  {
    name: 'Security Tools',
    skills: ['Wireshark', 'Nmap', 'Burp Suite', 'Metasploit', 'Wazuh SIEM', 'AnyRun', 'Kali Linux'],
  },
  {
    name: 'ML & Data Stack',
    skills: ['Python', 'PyTorch', 'TensorFlow', 'Scikit-learn', 'XGBoost', 'Pandas', 'NumPy', 'Matplotlib', 'Jupyter'],
  },
  {
    name: 'Software & Cloud',
    skills: ['FastAPI', 'React', 'TypeScript', 'Next.js', 'Docker', 'Supabase', 'SQLite', 'Git', 'AWS'],
  },
  {
    name: 'Security Domains',
    skills: ['Threat Modeling', 'Vulnerability Assessment', 'Penetration Testing', 'Incident Response', 'Risk Assessment', 'SIEM Monitoring', 'Secure SDLC'],
  },
];

const certifications = [
  {
    name: 'ISC2 Certified in Cybersecurity (CC)',
    issuer: 'ISC²',
    date: 'November 2022',
  },
  {
    name: 'Google Cybersecurity Professional Certificate',
    issuer: 'Google',
    date: 'September 2023',
  },
  {
    name: 'Cisco Certified Network Associate (CCNA)',
    issuer: 'Cisco',
    date: 'August 2015',
  },
];

export default function Home() {
  return (
    <div className="min-h-screen relative" style={{ background: '#000' }}>
      <MatrixRain />
      
      {/* Main Content */}
      <div className="relative z-10">
        {/* Header Section */}
        <header className="min-h-screen flex flex-col justify-center items-center px-4 py-20">
          <div className="text-center max-w-4xl mx-auto">
            {/* Status Indicator */}
            <div className="flex items-center justify-center gap-2 mb-8">
              <style>{`
                @keyframes pulse-dot {
                  0%, 100% { opacity: 1; box-shadow: 0 0 10px #0f0; }
                  50% { opacity: 0.5; box-shadow: 0 0 20px #0f0; }
                }
              `}</style>
              <span 
                className="w-2 h-2 rounded-full"
                style={{ 
                  background: '#0f0',
                  animation: 'pulse-dot 1.5s ease-in-out infinite'
                }}
              />
              <span className="font-mono text-xs tracking-widest" style={{ color: '#0f0' }}>
                SYSTEM ONLINE
              </span>
            </div>
            
            {/* Name */}
            <GlitchText 
              text="BRIAN N. NJENGA" 
              className="text-4xl md:text-6xl lg:text-7xl mb-6"
            />
            
            {/* Title */}
            <div className="mb-8">
              <p
                className="font-mono text-sm md:text-base tracking-wider mb-2"
                style={{ color: '#0ff' }}
              >
                PHD STUDENT, SECURE EMBEDDED SYSTEMS | CYBERSECURITY &amp; AI/ML SECURITY RESEARCHER
              </p>
              <style>{`
                @keyframes blink {
                  0%, 50% { opacity: 1; }
                  51%, 100% { opacity: 0; }
                }
              `}</style>
              <span 
                className="font-mono text-xs"
                style={{ color: '#0f0' }}
              >
                &gt; Securing the future through intelligent defense
                <span style={{ animation: 'blink 1s infinite' }}>_</span>
              </span>
            </div>
            
            {/* Contact Buttons */}
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              <ContactButton 
                icon={Mail} 
                label="bnjeynga2@gmail.com"
                href="mailto:bnjeynga2@gmail.com"
              />
              <ContactButton 
                icon={Linkedin} 
                label="LinkedIn"
                href="https://linkedin.com/in/briannjenga"
              />
              <ContactButton 
                icon={Github} 
                label="GitHub"
                href="https://github.com/BNdiki"
              />
              <ContactButton
                icon={GraduationCap}
                label="Google Scholar"
                href="https://scholar.google.com/citations?user=qH4IQyoAAAAJ&hl=en"
              />
              <ContactButton
                icon={MapPin}
                label="Baltimore, MD"
              />
            </div>
            
            {/* Scroll Indicator */}
            <div className="animate-bounce">
              <span className="font-mono text-xs" style={{ color: '#0f0' }}>
                [ SCROLL TO ACCESS ]
              </span>
            </div>
          </div>
        </header>

        {/* Main Sections */}
        <main className="max-w-6xl mx-auto px-4 pb-20 space-y-16">
          
          {/* System Overview */}
          <section>
            <SectionTitle icon={Terminal} title="SYSTEM_OVERVIEW" />
            <TerminalBox title="~/brian/profile.sh">
              <div className="space-y-3">
                <p style={{ color: '#0ff' }}>$ cat professional_summary.txt</p>
                <p className="leading-relaxed">
                  PhD student in Secure Embedded Systems and graduate researcher in the DEPA Lab at CEAMLS, Morgan State University.
                  I work on adversarial machine learning, federated learning security, and intrusion detection for IoT and avionics
                  systems, and I teach as a graduate assistant for two undergraduate signals courses.
                </p>
                <p className="mt-4" style={{ color: '#0ff' }}>$ echo $FOCUS_AREAS</p>
                <p>
                  <span className="px-2 py-1 mr-2 rounded" style={{ background: 'rgba(0, 255, 0, 0.2)' }}>
                    Adversarial ML Defense
                  </span>
                  <span className="px-2 py-1 mr-2 rounded" style={{ background: 'rgba(0, 255, 0, 0.2)' }}>
                    Federated Learning Security
                  </span>
                  <span className="px-2 py-1 mr-2 rounded" style={{ background: 'rgba(0, 255, 0, 0.2)' }}>
                    IoT &amp; Avionics IDS
                  </span>
                  <span className="px-2 py-1 rounded" style={{ background: 'rgba(0, 255, 0, 0.2)' }}>
                    LLM Security
                  </span>
                </p>
              </div>
            </TerminalBox>
          </section>

          {/* Security Research & Projects */}
          <section>
            <SectionTitle icon={Terminal} title="SECURITY_RESEARCH" />
            <div className="space-y-6">
              {projects.map((project, index) => (
                <ProjectCard key={index} project={project} />
              ))}
            </div>
          </section>

          {/* Publications */}
          <section>
            <SectionTitle icon={BookOpen} title="PUBLICATIONS_&_TALKS" />
            <TerminalBox title="~/research/publications.bib">
              <ul className="space-y-4 list-none">
                <li className="flex gap-2">
                  <span style={{ color: '#0f0' }}>›</span>
                  <span>
                    <span style={{ color: '#0ff' }}>HADF: A Hybrid Adaptive Defense Framework Against Poisoning and Identity-Based Attacks in Federated Learning-Based IoT Intrusion Detection Systems.</span>{' '}
                    Brian Njenga and Amjad Ali. 2026 IEEE/ACIS 27th International Conference on Computer and Information Science (ICIS), pp. 83–90. IEEE.{' '}
                    <a href="https://scholar.google.com/citations?view_op=view_citation&amp;hl=en&amp;user=qH4IQyoAAAAJ&amp;citation_for_view=qH4IQyoAAAAJ:u-x6o8ySG0sC" target="_blank" rel="noopener noreferrer" className="underline" style={{ color: '#0ff' }}>View on Google Scholar</a>
                  </span>
                </li>
                <li className="flex gap-2">
                  <span style={{ color: '#0f0' }}>›</span>
                  <span>
                    <span style={{ color: '#0ff' }}>Detection-Capable Defense Against Data Poisoning in Federated IoT Intrusion Detection.</span>{' '}
                    Abstract accepted for presentation, 2027 Emerging Researchers National (ERN) Conference in STEM.
                  </span>
                </li>
              </ul>
            </TerminalBox>
          </section>

          {/* Training & Research Participation */}
          <section>
            <SectionTitle icon={Terminal} title="TRAINING_&_RESEARCH" />
            <div className="space-y-6">
              {[
                {
                  role: 'Pilot Participant — AI-Assisted Cybersecurity Research Study',
                  org: 'Center for Equitable AI & Machine Learning Systems (CEAMLS)',
                  location: 'Morgan State University',
                  period: '2026',
                  bullets: [
                    'Selected as a pilot participant in a research study evaluating how AI assistance impacts cybersecurity task performance across vulnerability scanning, configuration audits, network penetration testing, IAM review, and data protection auditing.',
                  ],
                },
                {
                  role: 'Participant — CyberSTAR NSF CyberTraining',
                  org: 'Secure Transportation and Reliable Autonomy Program',
                  location: 'National Science Foundation / George Mason University',
                  period: '2026',
                  bullets: [
                    'Completed intensive hands-on training in securing next-generation transportation and autonomous cyber-physical systems, covering secure architecture, cyber-physical vulnerabilities, threat modeling, and defensive strategies for resilient autonomy.',
                  ],
                },
              ].map((item, i) => (
                <TerminalBox key={i} title={`~/training/${item.role.toLowerCase().replace(/[\s—]+/g, '_').replace(/[^a-z0-9_]/g, '')}.log`}>
                  <div className="space-y-2">
                    <div className="flex flex-wrap justify-between gap-2">
                      <span style={{ color: '#0ff' }} className="font-mono font-bold">{item.role}</span>
                      <span style={{ color: 'rgba(0,255,0,0.6)' }} className="font-mono text-xs">{item.period}</span>
                    </div>
                    <p style={{ color: 'rgba(0,255,0,0.7)' }} className="font-mono text-xs">{item.org} | {item.location}</p>
                    <ul className="mt-3 space-y-2 list-none">
                      {item.bullets.map((b, j) => (
                        <li key={j} className="flex gap-2">
                          <span style={{ color: '#0f0' }}>›</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </TerminalBox>
              ))}
            </div>
          </section>

          {/* Professional Experience */}
          <section>
            <SectionTitle icon={Briefcase} title="EXPERIENCE" />
            <div className="space-y-6">
              {[
                {
                  role: 'Graduate Researcher',
                  org: 'DEPA Lab, Center for Equitable AI & Machine Learning Systems (CEAMLS), Morgan State University',
                  location: 'Baltimore, MD',
                  period: 'Fall 2026 – Present',
                  bullets: [
                    'Research poisoning-resilient federated learning for drone and avionics networks under IEEE AESS Challenge 3.',
                    'Built the LLM Security Sandbox, a controlled platform for studying LLM and federated learning attacks and defenses.',
                    'Conducting PhD research on personalized federated learning for detecting changes in anxiety symptoms.',
                  ],
                },
                {
                  role: 'Graduate Teaching Assistant',
                  org: 'Morgan State University',
                  location: 'Baltimore, MD',
                  period: 'Fall 2026 – Present',
                  bullets: [
                    'Support two undergraduate courses, EEGR 221 (Signals and Systems) and EEGR 322 (Discrete Signals), through class sessions and student office hours.',
                    'Developing Learning Insight, a platform that gives students AI feedback on their reasoning.',
                  ],
                },
                {
                  role: 'Graduate Assistant & Teaching Assistant',
                  org: 'Morgan State University — CS Dept. & Office of International Affairs',
                  location: 'Baltimore, MD',
                  period: 'Oct 2024 – May 2026',
                  bullets: [
                    'Designed, implemented, and defended HADF — a hybrid adaptive defense framework for federated learning-based IoT IDS — evaluated against four adversarial attack classes across simulated IoT network environments using Python and TensorFlow.',
                    'Engineered a multi-layered ML security architecture combining anomaly-based client scoring, Byzantine-robust gradient aggregation, and calibrated differential privacy, addressing critical research gaps in real-time poisoning detection under IoT resource constraints.',
                  ],
                },
                {
                  role: 'Network Systems, Cloud & Cybersecurity Trainee',
                  org: 'Ripplewave Ltd',
                  location: 'Mombasa, Kenya',
                  period: 'Oct 2023 – Jul 2024',
                  bullets: [
                    'Deployed and hardened AWS cloud infrastructure (EC2, S3, IAM, VPC) for enterprise clients, implementing least-privilege IAM policies and security group rules that eliminated over-privileged access across 3 client environments.',
                    'Executed vulnerability assessments and network security audits across hybrid cloud deployments, documenting findings with CVE/CVSS severity scoring and delivering actionable remediation roadmaps.',
                    'Delivered structured security awareness training to 50+ end users, covering phishing identification, password hygiene, and secure data handling to reduce human-layer attack surface.',
                    'Performed enterprise network infrastructure installations including rack assembly, copper/fiber termination, and RJ45 patch panel builds, followed by point-to-point bandwidth testing and performance validation for client sites.',
                  ],
                },
                {
                  role: 'Service Point Advisor',
                  org: 'DHL Kenya Ltd',
                  location: 'Mombasa, Kenya',
                  period: 'Oct 2018 – Aug 2023',
                  bullets: [
                    'Processed 100+ inbound and outbound shipments daily maintaining on-time performance targets and full compliance with transit and customs safety standards.',
                    'Mentored youth career readiness skills through DHL\'s GoTeach partnership with SOS Children\'s Villages International, coaching 20+ young people on professional development.',
                  ],
                },
                {
                  role: 'Computer Systems & Software Technician Intern',
                  org: 'Kenya Ports Authority',
                  location: 'Mombasa, Kenya',
                  period: 'Jun 2016 – Aug 2016',
                  bullets: [
                    'Deployed and configured enterprise software (MS Office, SAP, KWATOS, Microsoft Forefront Endpoint Protection) across 50+ endpoints, supporting authority-wide IT infrastructure rollout.',
                    'Installed UTP and fiber optic structured cabling and diagnosed RJ45/VHF network connectivity failures, minimizing operational downtime across port authority IT systems.',
                  ],
                },
              ].map((exp, i) => (
                <TerminalBox key={i} title={`~/experience/${exp.role.toLowerCase().replace(/\s+/g, '_')}.log`}>
                  <div className="space-y-2">
                    <div className="flex flex-wrap justify-between gap-2">
                      <span style={{ color: '#0ff' }} className="font-mono font-bold">{exp.role}</span>
                      <span style={{ color: 'rgba(0,255,0,0.6)' }} className="font-mono text-xs">{exp.period}</span>
                    </div>
                    <p style={{ color: 'rgba(0,255,0,0.7)' }} className="font-mono text-xs">{exp.org} | {exp.location}</p>
                    <ul className="mt-3 space-y-2 list-none">
                      {exp.bullets.map((b, j) => (
                        <li key={j} className="flex gap-2">
                          <span style={{ color: '#0f0' }}>›</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </TerminalBox>
              ))}
            </div>
          </section>

          {/* Technical Arsenal */}
          <section>
            <SectionTitle icon={Terminal} title="TECHNICAL_ARSENAL" />
            <SkillGrid categories={skillCategories} />
          </section>

          {/* Certifications */}
          <section>
            <SectionTitle icon={Terminal} title="CERTIFICATIONS" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {certifications.map((cert, index) => (
                <CertificationCard key={index} cert={cert} />
              ))}
            </div>
          </section>
          {/* Education */}
          <section>
            <SectionTitle icon={GraduationCap} title="EDUCATION" />
            <TerminalBox title="~/education/morgan_state.log">
              <div className="space-y-3">
                <div className="flex flex-wrap justify-between gap-2">
                  <span style={{ color: '#0ff' }} className="font-mono font-bold">PhD, Secure Embedded Systems</span>
                  <span style={{ color: 'rgba(0,255,0,0.6)' }} className="font-mono text-xs">Fall 2026 – Present</span>
                </div>
                <p style={{ color: 'rgba(0,255,0,0.7)' }} className="font-mono text-xs pb-4">Morgan State University | Baltimore, MD</p>
                <div className="flex flex-wrap justify-between gap-2">
                  <span style={{ color: '#0ff' }} className="font-mono font-bold">M.S., Advanced Computing — Cybersecurity &amp; AI/ML Security</span>
                  <span style={{ color: 'rgba(0,255,0,0.6)' }} className="font-mono text-xs">Fall 2024 – Spring 2026</span>
                </div>
                <p style={{ color: 'rgba(0,255,0,0.7)' }} className="font-mono text-xs">Morgan State University | Baltimore, MD</p>
                <div className="mt-2 space-y-1">
                  <p><span style={{ color: '#0ff' }}>Thesis:</span> A Hybrid Adaptive Defense Framework Against Poisoning and Identity-Based Attacks in Federated Learning-Based IoT Intrusion Detection Systems</p>
                  <p><span style={{ color: '#0ff' }}>Award:</span> 2026 Academic Trailblazer Award (SOS Awards)</p>
                  <p><span style={{ color: '#0ff' }}>Roles:</span> Graduate Research Assistant · Teaching Assistant</p>
                </div>
              </div>
            </TerminalBox>
          </section>

        </main>

        {/* Footer */}
        <footer className="py-12 text-center border-t" style={{ borderColor: '#0f0' }}>
          <div 
            className="inline-block font-mono text-sm tracking-widest"
            style={{ color: '#0f0' }}
          >
            <span className="px-4 py-2 rounded" style={{ background: 'rgba(0, 255, 0, 0.1)', border: '1px solid #0f0' }}>
              ▓▓▓ SYSTEM ACCESS GRANTED ▓▓▓
            </span>
          </div>
          <p 
            className="mt-6 font-mono text-xs"
            style={{ color: 'rgba(0, 255, 0, 0.5)' }}
          >
            © {new Date().getFullYear()} Brian N. Njenga | All systems operational
          </p>
        </footer>
      </div>
    </div>
  );
}

function SectionTitle({ icon: Icon, title }: { icon: any; title: string }) {
  return (
    <div className="flex items-center gap-4 mb-8">
      <Icon size={20} style={{ color: '#0ff' }} />
      <h2 
        className="font-mono text-xl tracking-wider font-bold"
        style={{ color: '#0ff' }}
      >
        {title}
      </h2>
      <div 
        className="flex-1 h-px"
        style={{ background: 'linear-gradient(to right, #0ff, transparent)' }}
      />
    </div>
  );
}