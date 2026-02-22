'use client'

import Navigation from './components/Navigation'
import { ExternalLink, Github, Calendar, Shield, Code, Zap, ArrowRight, CheckCircle, Star } from 'lucide-react'

export default function Home() {
  const projects = [
    {
      id: 'rwa-risk-assessment',
      title: 'RWA Risk Assessment',
      description: 'AI-Powered Risk Assessment Platform with multi-oracle integration (Chainlink, Pyth) and zero-knowledge proof verification',
      url: 'https://rwa-risk-assessment.vercel.app',
      githubUrl: 'https://github.com/NinjjjaJoe/rwa-risk-assessment',
      tags: ['AI', 'RWA', 'Oracle', 'Risk Analysis']
    },
    {
      id: 'fractional-re',
      title: 'FractionalRE',
      description: 'Fractional Real Estate Tokenization Platform with ERC-20 property tokens',
      url: 'https://frontend-seven-opal-71.vercel.app',
      githubUrl: 'https://github.com/NinjjjaJoe/fractional-rwa-dapp',
      tags: ['RWA', 'Real Estate', 'DeFi']
    },
    {
      id: 'predictchain',
      title: 'PredictChain',
      description: 'Bloomberg Terminal of Probabilistic Markets - LMSR AMM for prediction markets',
      url: 'https://frontend-seven-opal-71.vercel.app',
      githubUrl: 'https://github.com/NinjjjaJoe/prediction-market-chain',
      tags: ['Prediction Markets', 'DeFi', 'LMSR']
    },
    {
      id: 'rental-escrow',
      title: 'Rental Escrow',
      description: 'Smart contract escrow platform with automated payments and dispute resolution',
      url: 'https://frontend-i4kl0pvlj-ninjjjajoes-projects.vercel.app',
      githubUrl: 'https://github.com/NinjjjaJoe/rental-escrow',
      tags: ['Real Estate', 'Escrow', 'Payments']
    },
    {
      id: 'iot-telecom',
      title: 'IoT Telecom',
      description: 'Blockchain-secured IoT devices with enterprise network management',
      url: 'https://frontend-mx7w27h3t-ninjjjajoes-projects.vercel.app',
      githubUrl: 'https://github.com/NinjjjaJoe/iot-telecom',
      tags: ['IoT', 'Telecom', 'Security']
    },
    {
      id: 'educhain',
      title: 'EduChain',
      description: 'Blockchain-verified education credentials and NFT diplomas',
      url: 'https://frontend-29hadrliu-ninjjjajoes-projects.vercel.app',
      githubUrl: 'https://github.com/NinjjjaJoe/educhain',
      tags: ['Education', 'NFT', 'Credentials']
    }
  ]

  const services = [
    {
      icon: <Code className="w-8 h-8 text-accent-blue" />,
      title: 'Smart Contract Development',
      description: 'Custom Solidity, Vyper, and Rust contracts for Ethereum, Polygon, Solana',
      features: ['ERC-20/721/1155', 'DeFi Protocols', 'DAO Governance', 'Cross-chain Bridges']
    },
    {
      icon: <Shield className="w-8 h-8 text-accent-blue" />,
      title: 'Security Audits',
      description: 'Comprehensive code reviews and vulnerability assessments',
      features: ['Formal Verification', 'Gas Optimization', 'Penetration Testing', 'Audit Reports']
    },
    {
      icon: <Zap className="w-8 h-8 text-accent-blue" />,
      title: 'Full-Stack dApp Integration',
      description: 'End-to-end blockchain application development',
      features: ['Web3.js/Ethers.js', 'IPFS Storage', 'Oracle Integration', 'DevOps & CI/CD']
    }
  ]

  return (
    <div className="min-h-screen bg-bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="gradient-navy text-white pt-32 pb-20 px-4">
        <div className="max-w-6xl mx-auto text-center fade-in-up">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
            <Star className="w-4 h-4 text-accent-gold" />
            <span className="text-sm">AI-Augmented Blockchain Consulting</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Accelerate Your Web3 Vision
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-4xl mx-auto">
            Get instant code snippets, security checks, and architectural guidance from ClawDBot. 
            When you need deeper expertise, our senior blockchain engineers turn ideas into battle-tested smart contracts.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#contact" className="btn-gold flex items-center justify-center gap-2">
              <Calendar size={20} />
              Book 15-min Discovery Call
              <ArrowRight size={20} />
            </a>
            <a href="#portfolio" className="btn-secondary bg-white/10 border-white text-white hover:bg-white/20">
              View Portfolio
            </a>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="stat-card">
              <div className="stat-number">18+</div>
              <div className="stat-label">Production dApps</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">$2.4B</div>
              <div className="stat-label">Assets Secured</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">100%</div>
              <div className="stat-label">Security Audited</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">5+</div>
              <div className="stat-label">Years Experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 bg-bg-light">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="section-title">Our Services</h2>
            <p className="section-subtitle">
              From first line of code to mainnet deployment and beyond
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <div key={idx} className="professional-card">
                <div className="mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-navy-dark">{service.title}</h3>
                <p className="text-text-light mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-subtitle">
              Enterprise-grade smart contracts and full-stack dApps we've built
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div key={project.id} className="project-card group">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-bold text-navy-dark">{project.title}</h3>
                    <div className="flex gap-2">
                      {project.url && (
                        <a 
                          href={project.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-gray-400 hover:text-accent-blue transition-colors"
                        >
                          <ExternalLink size={18} />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a 
                          href={project.githubUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-gray-400 hover:text-accent-blue transition-colors"
                        >
                          <Github size={18} />
                        </a>
                      )}
                    </div>
                  </div>
                  <p className="text-text-light text-sm mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, i) => (
                      <span key={i} className="px-3 py-1 bg-blue-50 text-accent-blue text-xs font-medium rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a href="https://portfolio-dashboard-delta-red.vercel.app" target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center gap-2">
              View Full Portfolio
              <ExternalLink size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 bg-bg-light">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="section-title">Flexible Pricing</h2>
            <p className="section-subtitle">
              Transparent rates, no hidden fees
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="pricing-card">
              <h3 className="text-2xl font-bold mb-2">Hourly</h3>
              <div className="text-4xl font-bold text-accent-blue mb-4">$450-900</div>
              <p className="text-text-light mb-6">Per hour, billed monthly</p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                  <span>Custom smart contracts</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                  <span>Security audits</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                  <span>Technical consulting</span>
                </li>
              </ul>
              <a href="#contact" className="btn-secondary w-full text-center block">
                Get Started
              </a>
            </div>

            <div className="pricing-card featured">
              <div className="text-accent-gold text-sm font-semibold mb-2">MOST POPULAR</div>
              <h3 className="text-2xl font-bold mb-2">Retainer</h3>
              <div className="text-4xl font-bold text-accent-blue mb-4">$6,000+</div>
              <p className="text-text-light mb-6">Per month, 20 hrs included</p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                  <span>Priority response time</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                  <span>Quarterly security audits</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                  <span>DevOps & monitoring</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                  <span>Dedicated engineer</span>
                </li>
              </ul>
              <a href="#contact" className="btn-primary w-full text-center block">
                Book Discovery Call
              </a>
            </div>

            <div className="pricing-card">
              <h3 className="text-2xl font-bold mb-2">Fixed-Price</h3>
              <div className="text-4xl font-bold text-accent-blue mb-4">Custom</div>
              <p className="text-text-light mb-6">Based on scope document</p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                  <span>Complete project delivery</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                  <span>Milestone-based payments</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                  <span>Transparent quote</span>
                </li>
              </ul>
              <a href="#contact" className="btn-secondary w-full text-center block">
                Request Quote
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="cta-section py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Build Your Next dApp?
          </h2>
          <p className="text-lg mb-8 text-blue-100">
            Schedule a 15-minute discovery call to discuss your project requirements and get a custom proposal within 48 hours
          </p>
          <a 
            href="https://calendly.com/your-company/consult-call" 
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold inline-flex items-center gap-2 text-lg"
          >
            <Calendar size={24} />
            Book Your Free Consultation
            <ArrowRight size={24} />
          </a>
          <p className="text-sm text-blue-200 mt-4">
            Or email us at: <a href="mailto:contact@clawdbot.com" className="underline">contact@clawdbot.com</a>
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy-dark text-white py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-4">ClawDBot</h3>
              <p className="text-gray-400 text-sm">AI-Powered Blockchain Consulting</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#services" className="footer-link">Smart Contracts</a></li>
                <li><a href="#services" className="footer-link">Security Audits</a></li>
                <li><a href="#services" className="footer-link">Full-Stack dApps</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#portfolio" className="footer-link">Portfolio</a></li>
                <li><a href="#pricing" className="footer-link">Pricing</a></li>
                <li><a href="#contact" className="footer-link">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="https://github.com/NinjjjaJoe" target="_blank" rel="noopener noreferrer" className="footer-link">GitHub</a></li>
                <li><a href="mailto:contact@clawdbot.com" className="footer-link">Email</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-gray-400 text-sm">
            <p>© 2026 ClawDBot Consulting. Built by King F50. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
