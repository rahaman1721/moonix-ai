<p align="center"><img src="assets/animated-banner.svg" width="100%" alt="MOONIX AI Banner" /></p>

<div align="center">

# 🌙 MOONIX AI

### Autonomous Penetration Testing & Cyber Defence Intelligence Platform

**"When the digital world goes dark, MOONIX AI shines."**

[![License: MIT](https://img.shields.io/badge/License-MIT-cyan.svg)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-15-black.svg)](https://nextjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115-teal.svg)](https://fastapi.tiangolo.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue.svg)](https://www.typescriptlang.org/)
[![Three.js](https://img.shields.io/badge/Three.js-R3F-orange.svg)](https://docs.pmnd.rs/react-three-fiber)

</div>

---

## 🌑 What is MOONIX AI?

MOONIX AI is an autonomous penetration testing platform that deploys intelligent **Red Team** and **Blue Team** AI agent swarms to discover, exploit, defend, and remediate security vulnerabilities — all visualized in a cinematic real-time 3D cyber battlefield.

The moon illuminates the darkness. MOONIX AI illuminates hidden vulnerabilities.

## ⚔️ How It Works

1. **Connect** your authorized application (website, API, mobile app, or source code)
2. **Red Team** agents autonomously discover and test for vulnerabilities
3. **Blue Team** agents detect attacks, contain threats, and generate patches
4. **Watch** the battle unfold in a real-time 3D arena
5. **Review** findings, approve fixes, and verify remediation

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 15, React 19, TypeScript, Tailwind CSS 4 |
| 3D Engine | Three.js, React Three Fiber, Drei |
| Animation | Framer Motion |
| State | Zustand |
| Backend | Python FastAPI |
| Database | SQLAlchemy + SQLite (dev) / PostgreSQL (prod) |
| Real-time | WebSocket (Socket.io) |
| Security | OWASP ZAP, Semgrep, Nuclei, Trivy |
| AI | Pluggable LLM provider (Gemini, OpenAI, etc.) |

## 🚀 Quick Start

### Prerequisites

- Node.js 20+
- Python 3.11+
- npm or pnpm

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate   # Windows
pip install -r requirements.txt
python -m uvicorn app.main:app --reload
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
moonix-ai/
├── frontend/          # Next.js 15 App
├── backend/           # Python FastAPI Server
├── demo-arena/        # Intentionally vulnerable test app
└── docker-compose.yml # Full stack deployment
```

## 🛡️ Security

This is a security testing platform. It must only be used on applications you own or have explicit authorization to test. See [SECURITY.md](SECURITY.md) for responsible usage guidelines.

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.

---

<div align="center">

**Built with 🌙 by [Obaidhur Rahaman](https://github.com/rahaman1721)**

</div>
