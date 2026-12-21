import { useState } from 'react';
import { Bot, X, Sparkles } from 'lucide-react';
// Future integration point: replace this informational panel with the independent
// assistant interface connected to Sonika's Python/FastAPI service. No AI calls here.
export default function AIAssistantButton() {
  const [open, setOpen] = useState(false);
  return <div className="assistant-wrap">{open && <div className="assistant-note"><button aria-label="Close assistant information" onClick={() => setOpen(false)}><X size={17}/></button><Sparkles size={22}/><h3>A little intelligence. Coming later.</h3><p>My AI portfolio assistant is a future project. For now, explore my work or say hello by email.</p><a href="mailto:sonikakc985@gmail.com">Say hello ↗</a></div>}<button className="assistant-button" aria-label="AI assistant information" aria-expanded={open} onClick={() => setOpen(!open)}><Bot size={25}/><span className="assistant-dot"/></button></div>;
}
