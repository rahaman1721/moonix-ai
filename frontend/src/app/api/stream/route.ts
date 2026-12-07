import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  let timer: ReturnType<typeof setInterval> | null = null;

  const stream = new ReadableStream({
    start(controller) {
      const encoder = new TextEncoder();

      const sendEvent = (event: string, data: any) => {
        try {
          const payload = `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
          controller.enqueue(encoder.encode(payload));
        } catch {
          // Controller might be closed
        }
      };

      // Send initial handshake
      sendEvent("connected", {
        status: "operational",
        grid: "100% Shielded",
        timestamp: new Date().toISOString()
      });

      let step = 0;
      const combatEvents = [
        {
          event: "wanda_probe",
          team: "red",
          actor: "Wanda",
          action: "Chaos Magic Probe",
          vector: "HSTS SSL Stripping Probe",
          message: "Wanda casting Chaos Magic: probing TLS downgrade vulnerabilities on target host.",
          cwe: "CWE-319",
          severity: "Critical"
        },
        {
          event: "vision_intercept",
          team: "blue",
          actor: "Vision",
          action: "Solar Gem Deflection",
          vector: "Virtual HSTS Shield Injection",
          message: "Vision Solar Gem beam engaged: intercepting probe, synthesizing virtual HSTS policy.",
          status: "Blocked"
        },
        {
          event: "wanda_probe",
          team: "red",
          actor: "Wanda",
          action: "Payload Synthesizer",
          vector: "XSS / CSP Header Audit",
          message: "Wanda injecting reflected payload: auditing missing Content-Security-Policy.",
          cwe: "CWE-79",
          severity: "High"
        },
        {
          event: "vision_intercept",
          team: "blue",
          actor: "Vision",
          action: "Patch Synthesizer",
          vector: "CSP Virtual Sandbox Synthesis",
          message: "Vision Patch Synthesizer: 4 virtual patches active, blocking unauthorized execution.",
          status: "Hardened"
        },
        {
          event: "wanda_probe",
          team: "red",
          actor: "Wanda",
          action: "Exploit Penetrator",
          vector: "Clickjacking / UI Redress",
          message: "Wanda probing framing vectors: testing X-Frame-Options SAMEORIGIN enforcement.",
          cwe: "CWE-1021",
          severity: "Medium"
        },
        {
          event: "vision_intercept",
          team: "blue",
          actor: "Vision",
          action: "Firewall Guardian",
          vector: "Frame Ancestry Locked",
          message: "Vision Firewall Guardian: frame ancestry validated, defense grid standing at 100%.",
          status: "Blocked"
        },
        {
          event: "system_status",
          team: "defense",
          actor: "MOONIX Core",
          message: "Autonomous cyber defense grid holding at 100% integrity.",
          score: 92,
          threatsBlocked: 5
        }
      ];

      timer = setInterval(() => {
        const item = combatEvents[step % combatEvents.length];
        sendEvent(item.event, {
          ...item,
          timestamp: new Date().toTimeString().split(" ")[0],
          stepIndex: step
        });
        step++;
      }, 4500);
    },
    cancel() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      "Connection": "keep-alive"
    }
  });
}
