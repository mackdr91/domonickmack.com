/**
 * Author: Domonick Mack
 * Date: 2026-12-14
 * Description: Centralized, strongly-typed portfolio content and 3D orbiting identity configuration for domonickmack.com.
 */

import type { PortfolioConfig } from '@/types/portfolio';

export const PORTFOLIO_DATA: PortfolioConfig = {
  fullName: 'Domonick Mack',
  headline:
    'Building resilient infrastructure, hardened networks, and AI-assisted software from rack to browser.',
  tagline: 'Infrastructure · Security · AI-Assisted Engineering',
  bio: [
    'I bridge the physical layer of mission-critical datacenters with modern systems administration, network engineering, and security-first software development.',
    'From racking and cabling high-availability servers to hardening Linux fleets, routing enterprise networks, and shipping AI-assisted indie applications, I love understanding how every layer of the stack fits together.',
  ],
  email: 'hello@domonickmack.com',
  location: 'United States',
  availability: 'Open to infrastructure, security, and indie build collaborations',
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/mackdr91',
      handle: '@mackdr91',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com',
      handle: 'Domonick Mack',
    },
    {
      label: 'X / Twitter',
      href: 'https://x.com',
      handle: '@domonickmack',
    },
  ],
  identityWords: [
    {
      id: 'datacenter-technician',
      label: 'Datacenter Technician',
      orbitRadiusX: 2.35,
      orbitRadiusZ: 1.35,
      verticalOffset: 0.72,
      initialAngleRad: 0.25,
      speedMultiplier: 1.0,
    },
    {
      id: 'system-admin',
      label: 'System Admin',
      orbitRadiusX: 2.15,
      orbitRadiusZ: 1.25,
      verticalOffset: 0.12,
      initialAngleRad: 1.55,
      speedMultiplier: 1.0,
    },
    {
      id: 'ai-indie-dev',
      label: 'AI-Assisted Indie Software Developer',
      orbitRadiusX: 2.55,
      orbitRadiusZ: 1.45,
      verticalOffset: -0.35,
      initialAngleRad: 2.82,
      speedMultiplier: 1.0,
    },
    {
      id: 'cybersecurity-enthusiast',
      label: 'Cybersecurity Enthusiast',
      orbitRadiusX: 2.3,
      orbitRadiusZ: 1.35,
      verticalOffset: 0.44,
      initialAngleRad: 4.05,
      speedMultiplier: 1.0,
    },
    {
      id: 'network-engineer',
      label: 'Network Engineer',
      orbitRadiusX: 2.2,
      orbitRadiusZ: 1.3,
      verticalOffset: -0.1,
      initialAngleRad: 5.3,
      speedMultiplier: 1.0,
    },
  ],
  projects: [
    {
      id: 'rackpulse-monitor',
      title: 'RackPulse Telemetry & IPMI Watchdog',
      category: 'Infrastructure',
      summary:
        'Lightweight bare-metal health aggregator polling IPMI sensors, thermal thresholds, and PSU redundancy across datacenter racks with instant alerting.',
      impact: 'Reduced hardware fault triage time across multi-rack lab environments.',
      techStack: ['Linux', 'Python', 'IPMI', 'Prometheus', 'Docker'],
      repoUrl: 'https://github.com/mackdr91',
      featured: true,
    },
    {
      id: 'netguard-vlan-auditor',
      title: 'NetGuard VLAN & Firewall Policy Auditor',
      category: 'Networking',
      summary:
        'Automated topology mapper and ACL drift detector validating segmented VLAN routes, BGP peers, and zero-trust firewall rules against baseline configs.',
      impact: 'Caught misconfigured egress rules before production maintenance windows.',
      techStack: ['BGP / OSPF', 'VLANs', 'Netmiko', 'TypeScript', 'YAML'],
      repoUrl: 'https://github.com/mackdr91',
      featured: true,
    },
    {
      id: 'sentinel-siem-triage',
      title: 'Sentinel AI Log Triage Assistant',
      category: 'Cybersecurity',
      summary:
        'Local-first security log analyzer that correlates SSH brute-force attempts, anomalous outbound DNS queries, and privilege escalations into concise incident briefs.',
      impact: 'Streamlined homelab and small-fleet threat hunting workflows.',
      techStack: ['Syslog', 'Next.js', 'TypeScript', 'LLM Workflows', 'Tailwind'],
      repoUrl: 'https://github.com/mackdr91',
      featured: true,
    },
    {
      id: 'domonickmack-3d',
      title: 'domonickmack.com — 2.5D Interactive Portfolio',
      category: 'AI & Software',
      summary:
        'Personal web presence featuring a custom GLSL depth-parallax portrait shader, choreographed GSAP reveal sequence, and accessible 3D orbiting identity tags.',
      impact: 'Built with containerized local dev, automated CI, and WCAG motion controls.',
      techStack: ['Next.js 15', 'Three.js', 'React Three Fiber', 'GSAP', 'GLSL'],
      repoUrl: 'https://github.com/mackdr91/domonickmack.com',
      liveUrl: 'https://domonickmack.com',
      featured: true,
    },
  ],
  experience: [
    {
      id: 'datacenter-ops',
      role: 'Datacenter Technician',
      organization: 'Mission-Critical Infrastructure Operations',
      period: 'Present',
      highlights: [
        'Provision, rack, cable, and decommission high-density compute and storage hardware under strict uptime SLAs.',
        'Diagnose physical layer faults across fiber/copper interconnects, DIMMs, drives, and power distribution units.',
        'Maintain disciplined cabling standards, asset inventory accuracy, and change-management documentation.',
      ],
    },
    {
      id: 'sysadmin-network',
      role: 'System Administrator & Network Engineer',
      organization: 'Systems & Network Architecture',
      period: 'Ongoing',
      highlights: [
        'Administer Linux and Windows Server workloads, virtualization clusters, automated backups, and container runtimes.',
        'Design and troubleshoot segmented L2/L3 networks, VLANs, VPN tunnels, DNS/DHCP, and stateful firewalls.',
        'Automate repetitive provisioning and configuration audits with Bash, Python, and Infrastructure-as-Code.',
      ],
    },
    {
      id: 'indie-security-dev',
      role: 'AI-Assisted Indie Software Developer & Security Builder',
      organization: 'Independent Projects',
      period: 'Ongoing',
      highlights: [
        'Build full-stack web apps and internal tooling using AI-assisted engineering workflows with strict code review and automated CI.',
        'Apply defense-in-depth practices, OWASP hardening, secret scanning, and least-privilege principles to every build.',
      ],
    },
  ],
  skills: [
    {
      category: 'Datacenter & Hardware',
      items: [
        'Server Rack & Stack',
        'Structured Fiber / Copper Cabling',
        'IPMI / iDRAC / iLO',
        'Hardware Triage & RMA',
        'PDU & Thermal Monitoring',
      ],
    },
    {
      category: 'Systems & Networking',
      items: [
        'Linux Administration',
        'TCP/IP, VLANs & Subnetting',
        'Routing & Switching',
        'Docker & Compose',
        'DNS, DHCP & VPNs',
      ],
    },
    {
      category: 'Cybersecurity',
      items: [
        'Network Hardening & Firewalls',
        'Log Analysis & Threat Hunting',
        'OWASP & AppSec Hygiene',
        'Least-Privilege IAM',
        'Vulnerability Triage',
      ],
    },
    {
      category: 'AI-Assisted Software Dev',
      items: [
        'TypeScript & Next.js',
        'Three.js / WebGL',
        'Python & Bash Automation',
        'GitHub Actions CI/CD',
        'AI Agentic Workflows',
      ],
    },
  ],
};
