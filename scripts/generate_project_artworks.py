import os
import math
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

os.makedirs('public/assets/projects', exist_ok=True)

WIDTH, HEIGHT = 1280, 720

def create_base_canvas(color_accent=(229, 9, 20)):
    # Create dark gradient background
    img = Image.new('RGB', (WIDTH, HEIGHT), color=(8, 8, 8))
    draw = ImageDraw.Draw(img)
    
    # Radial glow from center-right
    cx, cy = int(WIDTH * 0.65), int(HEIGHT * 0.5)
    max_r = int(WIDTH * 0.7)
    
    for r in range(max_r, 0, -15):
        alpha = int(45 * (1 - r / max_r) ** 2)
        r_col = int(color_accent[0] * (r / max_r) * 0.15 + color_accent[0] * 0.85 * (1 - r / max_r))
        g_col = int(color_accent[1] * (1 - r / max_r))
        b_col = int(color_accent[2] * (1 - r / max_r))
        draw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(r_col // 6, g_col // 6, b_col // 6))
        
    return img

def add_vignette(img):
    # Dark vignette along edges
    overlay = Image.new('RGBA', (WIDTH, HEIGHT), (0, 0, 0, 0))
    d = ImageDraw.Draw(overlay)
    for i in range(120):
        alpha = int(220 * (1 - i / 120))
        d.rectangle([i, i, WIDTH - i, HEIGHT - i], outline=(8, 8, 8, 255 - alpha))
    img.paste(overlay, (0, 0), overlay)
    return img

def render_prism():
    img = create_base_canvas((229, 9, 20))
    draw = ImageDraw.Draw(img)
    
    # Draw graph intelligence nodes and fraud rings
    nodes = [
        (640, 360, "CENTRAL MULE"),
        (480, 240, "ACCOUNT_A"),
        (800, 220, "SHELL_CORP"),
        (880, 420, "OFFSHORE_B"),
        (520, 480, "ACCOUNT_C"),
        (380, 380, "LAYER_IN"),
        (720, 520, "CASH_OUT"),
        (960, 300, "FLAGGED"),
    ]
    
    # Connect nodes with glowing vectors
    for i, (x1, y1, _) in enumerate(nodes):
        for j, (x2, y2, _) in enumerate(nodes):
            if i < j and (abs(x1 - x2) + abs(y1 - y2)) < 550:
                is_fraud = (i + j) % 2 == 0
                col = (229, 9, 20) if is_fraud else (180, 40, 50)
                width = 3 if is_fraud else 1
                draw.line([x1, y1, x2, y2], fill=col, width=width)
                
    # Draw radar concentric circles
    cx, cy = 640, 360
    for r in [100, 200, 300, 400]:
        draw.ellipse([cx - r, cy - r, cx + r, cy + r], outline=(90, 15, 20), width=1)
    
    # Draw nodes
    for x, y, label in nodes:
        draw.ellipse([x - 14, y - 14, x + 14, y + 14], fill=(229, 9, 20), outline=(255, 120, 120), width=2)
        draw.ellipse([x - 6, y - 6, x + 6, y + 6], fill=(255, 255, 255))
        draw.text((x + 18, y - 8), label, fill=(200, 200, 200))
        
    # Title badge watermark
    draw.text((60, 60), "PRISM // FINANCIAL CRIME SURVEILLANCE", fill=(229, 9, 20))
    draw.text((60, 85), "XGBOOST ML ENGINE • FALKORDB CYPHER GRAPHS • SHAP EXPLAINABILITY", fill=(140, 140, 140))
    
    return add_vignette(img)

def render_echoseek():
    img = create_base_canvas((240, 40, 60))
    draw = ImageDraw.Draw(img)
    
    # Soundwave frequencies & speech spectrogram
    cx, cy = 640, 380
    for i in range(120):
        angle = (i / 120) * math.pi * 2
        wave_amp = 60 + 90 * math.sin(i * 0.4) * math.cos(i * 0.15)
        x1 = cx + math.cos(angle) * 110
        y1 = cy + math.sin(angle) * 110
        x2 = cx + math.cos(angle) * (110 + abs(wave_amp))
        y2 = cy + math.sin(angle) * (110 + abs(wave_amp))
        
        hue_col = (240, int(30 + 80 * math.sin(i * 0.1)), int(60 + 60 * math.cos(i * 0.2)))
        draw.line([x1, y1, x2, y2], fill=hue_col, width=3)
        
    # Central acoustic core
    draw.ellipse([cx - 85, cy - 85, cx + 85, cy + 85], fill=(30, 8, 12), outline=(229, 9, 20), width=3)
    draw.ellipse([cx - 30, cy - 30, cx + 30, cy + 30], fill=(229, 9, 20))
    
    # Waveform horizontally across bottom
    for x in range(80, WIDTH - 80, 6):
        h = int(25 * math.sin(x * 0.05) + 35 * math.cos(x * 0.02) + 15 * math.sin(x * 0.12))
        draw.line([x, 560 - abs(h), x, 560 + abs(h)], fill=(180, 30, 40), width=2)
        
    draw.text((60, 60), "ECHOSEEK // KINETIC VOICE & VECTOR SEARCH", fill=(229, 9, 20))
    draw.text((60, 85), "252ms TTFT • SARVAM AI STT • GEMINI 2.5 FLASH • FAISS VECTOR RAG", fill=(140, 140, 140))
    return add_vignette(img)

def render_sankalp():
    img = create_base_canvas((220, 60, 30))
    draw = ImageDraw.Draw(img)
    
    # Shield & Governance Procurement Nodes
    cx, cy = 640, 360
    
    # Verified Hash-Chained Blockchain / Ledger Grid
    for row in range(5):
        y = 220 + row * 65
        for col in range(8):
            x = 360 + col * 75
            draw.rectangle([x, y, x + 55, y + 40], outline=(160, 40, 30), width=1, fill=(20, 10, 10))
            if col < 7:
                draw.line([x + 55, y + 20, x + 75, y + 20], fill=(229, 9, 20), width=2)
                
    # Center Emblem (Shield of Sovereign Innovation)
    shield_pts = [
        (cx, cy - 130),
        (cx + 90, cy - 80),
        (cx + 80, cy + 60),
        (cx, cy + 130),
        (cx - 80, cy + 60),
        (cx - 90, cy - 80)
    ]
    draw.polygon(shield_pts, outline=(255, 140, 40), fill=(40, 12, 10))
    draw.polygon(shield_pts, outline=(229, 9, 20), width=3)
    
    # Emblem star in center
    draw.ellipse([cx - 25, cy - 25, cx + 25, cy + 25], fill=(229, 9, 20), outline=(255, 200, 100), width=2)
    
    draw.text((60, 60), "SANKALP // NATIONAL INNOVATION MARKETPLACE", fill=(229, 9, 20))
    draw.text((60, 85), "PUBLIC PROCUREMENT • GEMINI KYC REVIEW • HASH-CHAINED AUDIT TRAILS", fill=(140, 140, 140))
    return add_vignette(img)

def render_multi_agent():
    img = create_base_canvas((200, 20, 40))
    draw = ImageDraw.Draw(img)
    
    # Swarm intelligence nodes (Researcher, Synthesizer, Critic, Tool Caller)
    agents = [
        (480, 260, "AGENT_RESEARCHER (Tavily)"),
        (800, 260, "AGENT_SYNTHESIZER (Mistral)"),
        (640, 480, "AGENT_CRITIC (LangGraph)"),
        (380, 420, "SCRAPER_WORKER"),
        (900, 420, "CITATION_ENGINE"),
    ]
    
    # Bidirectional cycle
    for i, (x1, y1, _) in enumerate(agents):
        for j, (x2, y2, _) in enumerate(agents):
            if i != j:
                draw.line([x1, y1, x2, y2], fill=(180, 30, 40), width=2)
                
    for x, y, name in agents:
        draw.ellipse([x - 22, y - 22, x + 22, y + 22], fill=(229, 9, 20), outline=(255, 160, 160), width=2)
        draw.ellipse([x - 8, y - 8, x + 8, y + 8], fill=(255, 255, 255))
        draw.text((x - 60, y + 28), name, fill=(210, 210, 210))
        
    draw.text((60, 60), "MULTI-AGENT RESEARCH SYSTEM // LANGGRAPH & MISTRAL", fill=(229, 9, 20))
    draw.text((60, 85), "AUTONOMOUS RESEARCH SWARMS • TAVILY DEEP WEB SEARCH • CITATION GRAPHS", fill=(140, 140, 140))
    return add_vignette(img)

def render_revamp():
    img = create_base_canvas((229, 20, 50))
    draw = ImageDraw.Draw(img)
    
    # Cybersecurity intelligence matrix
    cx, cy = 640, 350
    
    # Hexagonal defense matrix
    def draw_hex(x, y, r, col):
        pts = [(x + r * math.cos(math.radians(a)), y + r * math.sin(math.radians(a))) for a in range(30, 390, 60)]
        draw.polygon(pts, outline=col, width=2)
        
    for i in range(-3, 4):
        for j in range(-2, 3):
            hx = cx + i * 85
            hy = cy + j * 95 + (45 if i % 2 != 0 else 0)
            col = (229, 9, 20) if abs(i) + abs(j) < 3 else (70, 15, 20)
            draw_hex(hx, hy, 40, col)
            
    # Central Lock / Threat Shield
    draw.ellipse([cx - 40, cy - 40, cx + 40, cy + 40], fill=(20, 5, 5), outline=(229, 9, 20), width=3)
    draw.rectangle([cx - 15, cy - 8, cx + 15, cy + 18], fill=(229, 9, 20))
    draw.arc([cx - 12, cy - 25, cx + 12, cy - 5], 180, 0, fill=(255, 255, 255), width=4)
    
    draw.text((60, 60), "REVAMP AI // SMART INDIA HACKATHON 2026", fill=(229, 9, 20))
    draw.text((60, 85), "NTRO / NCIIPC CYBER INTELLIGENCE • RAG ARTIFACT GENERATION", fill=(140, 140, 140))
    return add_vignette(img)

def render_resolveos():
    img = create_base_canvas((210, 40, 40))
    draw = ImageDraw.Draw(img)
    
    # Deterministic State Machine Flowchart
    states = [
        (380, 360, "DISPUTE_INGEST"),
        (560, 240, "POLICY_EVAL"),
        (560, 480, "REFUND_GATE"),
        (760, 360, "DECISION_ENGINE"),
        (960, 360, "SETTLED_AUDIT"),
    ]
    
    for i in range(len(states)-1):
        x1, y1, _ = states[i]
        x2, y2, _ = states[i+1]
        draw.line([x1, y1, x2, y2], fill=(229, 9, 20), width=3)
    draw.line([states[1][0], states[1][1], states[3][0], states[3][1]], fill=(180, 30, 40), width=2)
    draw.line([states[2][0], states[2][1], states[3][0], states[3][1]], fill=(180, 30, 40), width=2)
    
    for x, y, name in states:
        draw.rectangle([x - 70, y - 25, x + 70, y + 25], fill=(25, 8, 10), outline=(229, 9, 20), width=2)
        draw.text((x - 55, y - 6), name, fill=(230, 230, 230))
        
    draw.text((60, 60), "RESOLVEOS // DETERMINISTIC ENTERPRISE RESOLUTION", fill=(229, 9, 20))
    draw.text((60, 85), "LANGGRAPH REASONING LOOP • FASTAPI BACKEND • VERIFIABLE AUDIT TRAILS", fill=(140, 140, 140))
    return add_vignette(img)

def render_reactor():
    img = create_base_canvas((240, 60, 20))
    draw = ImageDraw.Draw(img)
    
    # Continuous flow reactor tube schematic with thermal heat flux
    rx1, ry1 = 280, 280
    rx2, ry2 = 1000, 440
    
    # Reactor tube outline
    draw.rectangle([rx1, ry1, rx2, ry2], outline=(229, 9, 20), width=3, fill=(18, 6, 8))
    
    # Flow streamlines
    for y_offset in [-50, -25, 0, 25, 50]:
        y = 360 + y_offset
        draw.line([rx1 - 60, y, rx2 + 60, y], fill=(160, 40, 40), width=2)
        # Arrow heads
        draw.polygon([(rx2 + 50, y), (rx2 + 35, y - 6), (rx2 + 35, y + 6)], fill=(229, 9, 20))
        
    # Kinetic curve plot in lower center
    pts = []
    for x in range(320, 960, 10):
        norm_x = (x - 320) / 640.0
        # Yield curve peaking in middle
        yield_val = 85 * (norm_x ** 0.8) * math.exp(-1.8 * norm_x) * 2.8
        pts.append((x, int(420 - yield_val)))
    
    for i in range(len(pts)-1):
        draw.line([pts[i], pts[i+1]], fill=(255, 180, 40), width=4)
        
    draw.text((60, 60), "CHEMICAL REACTOR // PHYSICS-INFORMED ML SURROGATE", fill=(229, 9, 20))
    draw.text((60, 85), "NON-ISOTHERMAL FLOW KINETICS • SCIPY ODE SURROGATES • OPTIMAL YIELD", fill=(140, 140, 140))
    return add_vignette(img)

def render_synq():
    img = create_base_canvas((229, 9, 20))
    draw = ImageDraw.Draw(img)
    
    # Continuous Project Memory Vortex
    cx, cy = 640, 360
    
    # Spiral synaptic memory arms
    for a in range(0, 720, 10):
        rad = math.radians(a)
        r = a * 0.42
        x = cx + r * math.cos(rad)
        y = cy + r * math.sin(rad)
        size = int(2 + (a / 720) * 8)
        col = (int(160 + (a / 720) * 95), 15, int(20 + (a / 720) * 60))
        draw.ellipse([x - size, y - size, x + size, y + size], fill=col)
        
    # Central Graph Database Hub
    draw.ellipse([cx - 45, cy - 45, cx + 45, cy + 45], fill=(30, 8, 10), outline=(255, 120, 120), width=3)
    draw.text((cx - 30, cy - 8), "FALKOR", fill=(255, 255, 255))
    
    draw.text((60, 60), "SYNQ // MULTI-AGENT ORCHESTRATION & PROJECT MEMORY", fill=(229, 9, 20))
    draw.text((60, 85), "SHARED GRAPH MEMORY • DETERMINISTIC ROUTING • COLLABORATIVE AGENTS", fill=(140, 140, 140))
    return add_vignette(img)

def render_globetrotter():
    img = create_base_canvas((210, 40, 30))
    draw = ImageDraw.Draw(img)
    
    # Global Waypoints & Flight Arcs
    cx, cy = 640, 360
    # Isometric latitude / longitude lines
    for rx in [160, 260, 360]:
        draw.ellipse([cx - rx, cy - 140, cx + rx, cy + 140], outline=(80, 20, 25), width=1)
    draw.line([cx - 380, cy, cx + 380, cy], fill=(120, 25, 30), width=2)
    
    # City waypoints
    cities = [
        (420, 320, "PARIS"),
        (640, 260, "TOKYO"),
        (820, 340, "NEW YORK"),
        (560, 420, "MUMBAI"),
        (760, 440, "SYDNEY")
    ]
    
    for i in range(len(cities)-1):
        x1, y1, _ = cities[i]
        x2, y2, _ = cities[i+1]
        # Curved bezier approximation
        draw.line([x1, y1, x2, y2], fill=(229, 9, 20), width=2)
        
    for x, y, name in cities:
        draw.ellipse([x - 8, y - 8, x + 8, y + 8], fill=(255, 255, 255), outline=(229, 9, 20), width=2)
        draw.text((x + 14, y - 8), name, fill=(220, 220, 220))
        
    draw.text((60, 60), "GLOBETROTTER // COLLABORATIVE TRAVEL PLANNER", fill=(229, 9, 20))
    draw.text((60, 85), "AI TRAVEL COPILOT • MULTI-CITY ITINERARIES • LIVE GROUP BUDGETING", fill=(140, 140, 140))
    return add_vignette(img)

def render_hh_goa():
    img = create_base_canvas((240, 20, 40))
    draw = ImageDraw.Draw(img)
    
    # Holographic Builder ID Pass
    cx, cy = 640, 360
    card_w, card_h = 420, 250
    draw.rectangle([cx - card_w//2, cy - card_h//2, cx + card_w//2, cy + card_h//2], fill=(18, 8, 10), outline=(229, 9, 20), width=3)
    
    # Holographic diagonal beam
    draw.line([cx - card_w//2 + 40, cy - card_h//2, cx + card_w//2, cy + card_h//2 - 40], fill=(255, 80, 80), width=2)
    
    # ID Pass layout
    draw.rectangle([cx - card_w//2 + 25, cy - card_h//2 + 35, cx - card_w//2 + 105, cy - card_h//2 + 135], outline=(180, 40, 40), fill=(35, 10, 15))
    draw.text((cx - card_w//2 + 40, cy - card_h//2 + 75), "PHOTO", fill=(120, 50, 50))
    
    draw.text((cx - card_w//2 + 130, cy - card_h//2 + 40), "HACKER HOUSE GOA 2026", fill=(255, 255, 255))
    draw.text((cx - card_w//2 + 130, cy - card_h//2 + 65), "BUILDER ACCESS PASS", fill=(229, 9, 20))
    draw.text((cx - card_w//2 + 130, cy - card_h//2 + 95), "OCTOBER 28–31 • GOA, INDIA", fill=(160, 160, 160))
    draw.text((cx - card_w//2 + 130, cy - card_h//2 + 120), "#FrameInGoa • VIP VERIFIED", fill=(255, 180, 60))
    
    # Barcode lines along bottom
    for x in range(cx - card_w//2 + 25, cx + card_w//2 - 25, 8):
        draw.line([x, cy + card_h//2 - 45, x, cy + card_h//2 - 15], fill=(220, 220, 220), width=3 if (x // 8) % 3 == 0 else 1)
        
    draw.text((60, 60), "HH GOA // BUILDER ID PASS GENERATOR", fill=(229, 9, 20))
    draw.text((60, 85), "HACKER HOUSE GOA 2026 • INSTANT HIGH-RES CANVAS EXPORT • BADGING", fill=(140, 140, 140))
    return add_vignette(img)

# Generate all
renderers = {
    'prism.jpg': render_prism,
    'echoseek.jpg': render_echoseek,
    'sankalp.jpg': render_sankalp,
    'multi_agent.jpg': render_multi_agent,
    'revamp_ai.jpg': render_revamp,
    'resolveos.jpg': render_resolveos,
    'chemical_reactor.jpg': render_reactor,
    'synq.jpg': render_synq,
    'globetrotter.jpg': render_globetrotter,
    'hh_goa.jpg': render_hh_goa,
}

for filename, func in renderers.items():
    res = func()
    path = os.path.join('public/assets/projects', filename)
    res.save(path, quality=95)
    print(f'Generated: {path}')

print('All 10 project posters generated successfully!')
