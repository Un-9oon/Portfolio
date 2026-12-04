export interface ProjectWeapon {
  id: string;
  name: string;
  callsign: string;
  category: string;
  stack: string[];
  mitreTag: string;
  threatLevel: 'CRITICAL' | 'HIGH' | 'OPERATIONAL';
  description: string;
  details: string[];
  disassembly: string;
  terminalOutput: string[];
  packetFlow?: { protocol: string; direction: string; payload: string }[];
}

export interface OperationTimeline {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  badge: string;
  description: string;
  highlights: string[];
  tech: string[];
}

export interface Credential {
  id: string;
  title: string;
  issuer: string;
  date: string;
  code: string;
  category: 'NETWORK' | 'RED_TEAM' | 'BLUE_TEAM' | 'DEV';
  description: string;
}

export const OPERATOR_DATA = {
  callsign: "0xUMAR",
  name: "MUHAMMAD UMAR SHAHZAD",
  title: "OFFENSIVE SECURITY ENGINEER // RED TEAM OPERATOR",
  location: "ISLAMABAD / RAWALPINDI, PK",
  status: "ONLINE // MONITORING_KERNEL",
  pgpFingerprint: "573C 4733 094F 7837 18AF 381E 14EE 842E 692E CB87",
  signalId: "+92 329 5965867",
  email: "cyphersec.404@gmail.com", // Primary contact
  phone: "0329-5965867",
  links: {
    github: "https://github.com/Un-9oon",
    linkedin: "https://www.linkedin.com/in/0m4r5h4hzad/",
    resume: "./resume.pdf"
  },
  featuredRepos: [
    { name: "Evasive Rev Shell" },
    { name: "ZynChat", url: "https://github.com/Un-9oon/ZynChat" },
    { name: "AnonGuard" }
  ],
  education: [
    {
      id: "air-university", period: "2024 - 2028 (EXPECTED)", role: "BS CYBER SECURITY STUDENT",
      organization: "Air University", location: "ISLAMABAD, PAKISTAN", badge: "EDUCATION",
      description: "Pursuing a Bachelor of Science in Cyber Security at Air University, Islamabad.",
      highlights: ["Expected completion: 2028"], tech: ["BS Cyber Security"]
    },
    {
      id: "intermediate-fsc", period: "2022 - 2024", role: "INTERMEDIATE — FSC PRE-ENGINEERING",
      organization: "Cadet College Jajja", location: "PUNJAB, PAKISTAN", badge: "EDUCATION",
      description: "Completed Intermediate (FSc Pre-Engineering) at Cadet College Jajja.",
      highlights: [], tech: ["FSc Pre-Engineering"]
    },
    {
      id: "matric-computer-science", period: "2020 - 2022", role: "MATRICULATION — COMPUTER SCIENCE",
      organization: "Cadet College Jajja", location: "PUNJAB, PAKISTAN", badge: "EDUCATION",
      description: "Completed Matriculation with Computer Science at Cadet College Jajja.",
      highlights: [], tech: ["Computer Science"]
    }
  ] as OperationTimeline[],
  manifesto: [
    "Firewalls", "and", "EDRs", "are", "just", "assumptions", "waiting", "to", "be", "tested.",
    "From", "user-mode", "APC", "injection", "to", "kernel", "space", "hooks,",
    "I", "specialize", "in", "the", "shadows", "between", "security", "layers.",
    "True", "resilience", "is", "forged", "not", "by", "compliance", "checklists,",
    "but", "by", "rigorous,", "uncompromising", "adversary", "emulation."
  ],
  orbitSkills: [
    { name: "Managing Networks & Systems" },
    { name: "Malware Development" },
    { name: "Programming: C++, Python, HTML, CSS, Rust, Flutter" },
    { name: "Offensive Security" },
    { name: "Ethical Hacking" },
    { name: "Log Analysis" },
    { name: "Security Tools Development" },
    { name: "Linux Administration" },
    { name: "Open-Source Intelligence (OSINT)" },
    { name: "Security Research" },
    { name: "SOC Analyst" }
  ],
  weapons: [
    {
      id: "shield-watch",
      name: "ShieldWatch",
      callsign: "SHIELD_WATCH // EDR-RASP",
      category: "NEXTGEN EDR & RASP ENGINE",
      stack: ["Go", "Rust", "eBPF", "ETW", "Linux Kernel", "WebSockets"],
      mitreTag: "T1055 / T1562 / T1056",
      threatLevel: "CRITICAL" as const,
      description: "Dual-engine enterprise endpoint defense & runtime self-protection system fusing low-level eBPF probes with a distributed Go C2 telemetry coordinator.",
      details: [
        "Linux eBPF kernel hooks monitoring sys_enter_execve, sys_enter_ptrace, and raw socket creation",
        "Windows ETW telemetry parsing runtime RPC binds and direct syscall anomalies",
        "In-process RASP middleware enforcing zero-trust path traversal prevention and brute-force quarantine",
        "Sub-millisecond alert ingestion pipeline routing high-entropy payloads to analysis engine"
      ],
      disassembly: `SEC("tracepoint/syscalls/sys_enter_execve")
int trace_execve(struct trace_event_raw_sys_enter *ctx) {
    u32 pid = bpf_get_current_pid_tgid() >> 32;
    struct task_struct *task = (struct task_struct *)bpf_get_current_task();
    char comm[16];
    bpf_get_current_comm(&comm, sizeof(comm));
    if (comm[0] == 'c' && comm[1] == '2') {
        bpf_send_signal(9); // SIGKILL immediate quarantine
    }
    return 0;
}`,
      terminalOutput: [
        "[+] eBPF probe loaded into ring 0 memory: fd=7",
        "[+] Hooked sys_enter_execve -> attaching JIT compiled bytecode",
        "[*] Telemetry agent listening on UNIX domain socket /var/run/sw.sock",
        "[ALERT] Process 0x48F2 attempted unauthorized memory remap (PROT_EXEC|PROT_WRITE)",
        "[KILL] SIGKILL dispatched to PID 18674 — telemetry committed to Go C2"
      ],
      packetFlow: [
        { protocol: "eBPF/RingBuffer", direction: "KERNEL -> AGENT", payload: "EVENT_EXECVE[PID=18674,COMM=nc.traditional]" },
        { protocol: "mTLS/HTTP2", direction: "AGENT -> C2", payload: "ALERT[LEVEL=CRITICAL,ACTION=TERMINATE,HASH=e3b0c44]" },
        { protocol: "WSS/Secure", direction: "C2 -> DASHBOARD", payload: "STATE_SYNC[HOST=srv-node-04,STATUS=SECURED]" }
      ]
    },
    {
      id: "stealth-reverse-shell",
      name: "Stealth WSS Shell",
      callsign: "STEALTH_WSS // AP-COVERT",
      category: "EVASIVE WSS REVERSE SHELL FRAMEWORK",
      stack: ["Rust", "Tor SOCKS5", "BoringSSL", "JA3 Masking", "x86_64 Asm"],
      mitreTag: "T1071.001 / T1090.003 / T1027",
      threatLevel: "CRITICAL" as const,
      description: "Fully evasive cross-platform persistence and beaconing implant engineered with 9+ defense evasion techniques to outmaneuver modern NDR & EDR telemetry.",
      details: [
        "Tor onion multi-hop transport ensuring mathematical zero attribution for operational operators",
        "Chrome TLS JA3 fingerprint impersonation via BoringSSL handshake emulation",
        "Split-process memory architecture with XOR payload obfuscation and fileless in-memory staging",
        "Sleep mask encryption (Ekko / Cronos style) encrypting implant heap during idle cycles"
      ],
      disassembly: `mov rsi, [rsp + 0x20]      ; encrypted shellcode pointer
xor rax, rax
.decrypt_loop:
lodsb
xor al, 0x5A              ; dynamic polymorphic XOR key
stosb
loop .decrypt_loop
push rdi
ret                       ; direct stealth trampoline into memory`,
      terminalOutput: [
        "[+] Resolving Tor SOCKS5 proxy via 127.0.0.1:9050",
        "[+] BoringSSL ClientHello negotiated: JA3=771,4865-4866-4867,0-23-65281-10-11-35-16-5-13-18-51-45-43-27",
        "[+] TLS Handshake mimics: Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/126.0.0.0",
        "[*] Entering sleep mask state: VirtualProtect(PAGE_NOACCESS) for 60000ms",
        "[+] Wakeup triggered via APC queue — heap decrypted in 0.42ms"
      ],
      packetFlow: [
        { protocol: "SOCKS5/Tor", direction: "IMPLANT -> RELAY", payload: "CONNECT 3g2upl5pq6kufc4m.onion:443" },
        { protocol: "TLS1.3/JA3", direction: "IMPLANT -> C2", payload: "BEACON[ID=0xDEADBEEF,UPTIME=14820s,ENC=CHACHA20]" }
      ]
    },
    {
      id: "cerebrus",
      name: "Cerebrus Exploitation Pipeline",
      callsign: "CEREBRUS // AUTOMATED_KILLCHAIN",
      category: "AUTOMATED RECON & EXPLOITATION FRAMEWORK",
      stack: ["Python", "CVE Parser", "Asynchronous Scapy", "DNS Brute", "Shodan API"],
      mitreTag: "T1595 / T1190 / T1059",
      threatLevel: "HIGH" as const,
      description: "Full-chain exploitation engine converting passive reconnaissance into verified initial access vectors across enterprise perimeter topologies.",
      details: [
        "15+ autonomous recon engines spanning multi-resolver DNS brute-forcing and OSINT aggregation",
        "Active vulnerability analyzer auto-correlating CVE databases against live service banners",
        "Dynamic exploit payload generator tailored to targeted web daemon versions and TLS configs",
        "Automated proof-of-concept synthesis with non-destructive verification callbacks"
      ],
      disassembly: `def execute_chain(target: Target) -> ExploitResult:
    recon_data = await asyncio.gather(
        dns_brute.scan(target.host),
        port_mapper.probe(target.host),
        cve_correlator.lookup(target.banners)
    )
    for cve in recon_data.vulnerabilities:
        payload = weaponize_module(cve.id, target.arch)
        if verify_dry_run(payload, target):
            return dispatch_payload(target, payload)`,
      terminalOutput: [
        "[+] Ingesting scope CIDR: 198.51.100.0/24",
        "[*] Subdomain discovery: 42 live hostnames resolved across 8 nameservers",
        "[+] Banner parsed: Apache/2.4.49 -> CVE-2021-41773 Path Traversal candidate",
        "[!] Dry-run verification positive: HTTP 200 /cgi-bin/.%2e/.%2e/bin/sh accessible",
        "[SUCCESS] Cerebrus shell established: UID=33(www-data) GID=33(www-data)"
      ]
    },
    {
      id: "sched-awrr",
      name: "Linux SCHED_AWRR",
      callsign: "KERNEL // SCHED_AWRR",
      category: "CUSTOM LINUX KERNEL SCHEDULER",
      stack: ["C", "Linux Kernel Core", "EWMA Math", "x86_64 Ring-0", "Bash"],
      mitreTag: "T1547.006 / T1014",
      threatLevel: "HIGH" as const,
      description: "Custom kernel-space task scheduling policy featuring adaptive timeslice calculation and exponential moving average (EWMA) behavior classification.",
      details: [
        "Engineered inside Linux kernel scheduler core replacing standard CFS under heavy load",
        "Dynamic task prioritization utilizing EWMA-based voluntary vs involuntary context switches",
        "Lockless starvation prevention algorithm guaranteeing bounded latency for low-priority workers",
        "Extensive kernel stress testing with zero panic kernel regressions under 100% core saturation"
      ],
      disassembly: `static void update_curr_awrr(struct rq *rq) {
    struct task_struct *curr = rq->curr;
    u64 now = rq_clock_task(rq);
    u64 delta_exec = now - curr->se.exec_start;
    curr->awrr_score = (curr->awrr_score * 7 + delta_exec) >> 3; // EWMA alpha=0.125
    if (curr->awrr_score > AWRR_MAX_BURST)
        resched_curr(rq);
}`,
      terminalOutput: [
        "[KERNEL] Registering new scheduling class: SCHED_AWRR (id=9)",
        "[KERNEL] CPU0-15: Initialized AWRR runqueues with EWMA tracking",
        "[BENCH] 1,000,000 thread context-switch benchmark completed in 1.482s",
        "[STATUS] CPU starvation events reduced by 34.2% relative to CFS baseline",
        "[SYSTEM] Zero kernel oops / tainted flags reported during 72-hour burn-in"
      ]
    },
    {
      id: "phantom-gate",
      name: "PhantomGate",
      callsign: "PHANTOM // AITM_PROXY",
      category: "ADVERSARY-IN-THE-MIDDLE REVERSE PROXY",
      stack: ["Go", "Reverse Proxy", "WebSocket", "Session Hijacking", "TLS Termination"],
      mitreTag: "T1557 / T1111 / T1539",
      threatLevel: "HIGH" as const,
      description: "Transparent Adversary-in-the-Middle reverse proxy framework designed for enterprise Red Team engagements to bypass modern FIDO2/MFA authentication flows.",
      details: [
        "Dynamic DOM manipulation injecting transparent credential hooks on enterprise SSO gateways",
        "Session cookie and Bearer token capture in real-time without breaking legitimate user workflows",
        "WebSocket operator dashboard with live victim telemetry, geo-IP lookup, and instantaneous replay",
        "Automated session rejuvenation script converting captured tokens into persistent API sessions"
      ],
      disassembly: `func (p *AITMProxy) ServeHTTP(w http.ResponseWriter, r *http.Request) {
    p.interceptCredentials(r)
    resp, _ := p.transport.RoundTrip(r)
    p.stripSecurityHeaders(resp.Header)
    p.injectOperatorBeacon(resp)
    copyHeader(w.Header(), resp.Header)
    io.Copy(w, resp.Body)
}`,
      terminalOutput: [
        "[+] PhantomGate listener bound to 0.0.0.0:443 (Wildcard SSL cert verified)",
        "[+] Inbound connection from 103.255.4.12 [User-Agent: Safari Mobile iOS]",
        "[*] Transparent SSO proxying initialized for target domain: sso.target-corp.com",
        "[CAPTURE] SAML assertion intercepted: user=umar.s@target-corp.com",
        "[SESSION] Session token ESTSAuthPersistent extracted and forwarded to operator"
      ]
    },
    {
      id: "zynchat-crypto",
      name: "ZynChat Post-Quantum",
      callsign: "ZYNCHAT // ML-KEM_PQC",
      category: "POST-QUANTUM SECURE MESSAGING",
      stack: ["Flutter", "Dart", "Node.js", "PostgreSQL", "ML-KEM/Kyber768", "Double Ratchet"],
      mitreTag: "T1573.002 / T1005",
      threatLevel: "OPERATIONAL" as const,
      description: "Post-Quantum encrypted cross-platform communication architecture integrating Kyber768 lattice cryptography and Signal-style Double Ratchet protocols.",
      details: [
        "Next-generation lattice-based key encapsulation mechanism (ML-KEM/Kyber768)",
        "Perfect Forward Secrecy (PFS) and break-in recovery through ephemeral ECDH ratchet steps",
        "ShieldWatch RASP integration preventing memory dump extraction and debugger hooks",
        "Hardware-backed enclave key storage on iOS and Android devices"
      ],
      disassembly: `// ML-KEM-768 Decapsulation routine
int crypto_kem_dec(unsigned char *ss, const unsigned char *ct, const unsigned char *sk) {
    uint8_t buf[2 * KYBER_SYMBYTES];
    indcpa_dec(buf, ct, sk);
    for (int i = 0; i < KYBER_SYMBYTES; i++)
        buf[KYBER_SYMBYTES + i] = sk[KYBER_INDCPA_SECRETKEYBYTES + i];
    hash_g(ss, buf, 2 * KYBER_SYMBYTES);
    return 0;
}`,
      terminalOutput: [
        "[PQC] Initializing Kyber768 lattice generator: n=256, k=3, q=3329",
        "[RATIO] Ephemeral ECDH keypair generated: Curve25519 root ratchet advanced",
        "[RASP] Hardware keystore validated: Android Keystore StrongBox active",
        "[STATUS] PQC handshake verified: 128-byte shared secret negotiated in 1.1ms"
      ]
    }
  ] as ProjectWeapon[],
  operations: [
    {
      id: "tech-hierarchy-internship",
      period: "COMPLETED",
      role: "PENETRATION TESTING INTERN",
      organization: "Tech Hierarchy",
      location: "PAKISTAN",
      badge: "COMPLETED // INTERNSHIP",
      description: "Completed a penetration testing internship focused on vulnerability assessment, web application security testing, network reconnaissance, exploitation techniques, and professional reporting.",
      highlights: [
        "Gained hands-on experience with vulnerability assessment and web application security testing",
        "Practiced network reconnaissance and exploitation techniques",
        "Prepared professional security assessment reports",
        "Applied industry-standard tools and methodologies in practical testing work"
      ],
      tech: ["Vulnerability Assessment", "Web App Testing", "Network Recon", "Exploitation", "Security Reporting"]
    },
    {
      id: "nccs-redteam-internship",
      period: "2-MONTH INTERNSHIP",
      role: "RED TEAM OPERATOR",
      organization: "National Centre for Cyber Security",
      location: "PAKISTAN",
      badge: "COMPLETED // RED TEAM",
      description: "Completed a two-month internship with hands-on exposure to real-world security projects and identifying vulnerabilities in IoT systems.",
      highlights: [
        "Gained practical exposure to Red Team operations",
        "Worked on security projects involving IoT systems",
        "Built experience finding and reporting security flaws"
      ],
      tech: ["IoT Security", "Vulnerability Assessment", "Red Team Operations"]
    },
    {
      id: "bounty-research",
      period: "CONTINUOUS",
      role: "INDEPENDENT SECURITY RESEARCHER & CTF PLAYER",
      organization: "Global Threat Research / Bug Bounty",
      location: "REMOTE // DISTRIBUTED",
      badge: "FIELD OPERATIONS",
      description: "Conducting continuous security research into defense evasion, endpoint detection bypasses, memory injection techniques, and competitive CTF problem solving.",
      highlights: [
        "Participant, NUST AI Hackathon — engineered intelligent cyber threat defense prototype",
        "40+ CTF pwn/rev challenges solved across TryHackMe and HackTheBox platforms",
        "Published technical writeups on split-process memory injection and BoringSSL JA3 fingerprinting"
      ],
      tech: ["Reverse Engineering", "Metasploit", "LinPEAS", "Shodan", "YARA", "Snort/Suricata"]
    }
  ],
  credentials: [
    {
      id: "ccna1",
      title: "Networking Basics (CCNA 1)",
      issuer: "Cisco Networking Academy",
      date: "2024",
      code: "CSCO-NET-882194",
      category: "NETWORK",
      description: "Comprehensive mastery of TCP/IP, OSI layers, routing tables, subnets, ARP poisoning mitigation, and packet inspection."
    },
    {
      id: "ethical-hacking",
      title: "Ethical Hacking",
      issuer: "Cisco Networking Academy",
      date: "2024",
      code: "CSCO-EH-449102",
      category: "RED_TEAM",
      description: "Offensive exploitation methodologies, vulnerability assessment, social engineering tactics, and perimeter penetration testing."
    },
    {
      id: "soc-l1",
      title: "SOC Analyst L1",
      issuer: "Cyber Academy",
      date: "2024",
      code: "CA-SOC1-772910",
      category: "BLUE_TEAM",
      description: "SIEM log correlation, incident triage, memory dump triage, YARA signature creation, and intrusion detection tuning."
    },
    {
      id: "web-dev",
      title: "Web Development",
      issuer: "SES Academy",
      date: "2023",
      code: "SES-DEV-109283",
      category: "DEV",
      description: "Full-stack web application development, DOM architecture, modern RESTful APIs, and responsive UI engineering."
    },
    {
      id: "nust-hackathon",
      title: "Participant — NUST AI Hackathon",
      issuer: "National University of Sciences & Technology (NUST)",
      date: "2024",
      code: "NUST-AI-COMP",
      category: "RED_TEAM",
      description: "Built automated intelligent threat detection system under 48-hour competitive hackathon conditions."
    }
  ],
  mitreMatrix: [
    { id: "T1055", name: "Process Injection", tactic: "Defense Evasion / PrivEsc", tool: "ShieldWatch / Stealth Shell" },
    { id: "T1059", name: "Command & Scripting", tactic: "Execution", tool: "Cerebrus / ReconStrike" },
    { id: "T1071", name: "App Layer Protocol", tactic: "Command and Control", tool: "Stealth WSS / PhantomGate" },
    { id: "T1027", name: "Obfuscated Files/Info", tactic: "Defense Evasion", tool: "Rust Implants / XOR Mask" },
    { id: "T1547", name: "Boot or Logon Autostart", tactic: "Persistence", tool: "Linux SCHED_AWRR / LKM" },
    { id: "T1562", name: "Impair Defenses", tactic: "Defense Evasion", tool: "eBPF Nullifier / ETW Blocker" },
    { id: "T1557", name: "Adversary-in-the-Middle", tactic: "Credential Access", tool: "PhantomGate SSO Proxy" },
    { id: "T1573", name: "Encrypted Channel", tactic: "Command and Control", tool: "ZynChat Kyber768 / BoringSSL" }
  ]
};
