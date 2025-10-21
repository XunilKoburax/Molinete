import React, { useState, useRef, useEffect } from 'react';
import { AiMessage, Sow, Farm } from '../types';
import { getAiAnalysis } from '../services/geminiService';
import { AiIcon, LoadingSpinner, PigIcon } from './icons';

interface AiAssistantProps {
  sow: Sow | null;
  farm: Farm | null;
}

export const AiAssistant: React.FC<AiAssistantProps> = ({ sow, farm }) => {
    const [messages, setMessages] = useState<AiMessage[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }

    useEffect(scrollToBottom, [messages]);

    const handleSend = async () => {
        if (!input.trim() || isLoading) return;

        const userMessage: AiMessage = { sender: 'user', text: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const aiResponse = await getAiAnalysis(input, sow, farm);
            const aiMessage: AiMessage = { sender: 'ai', text: aiResponse };
            setMessages(prev => [...prev, aiMessage]);
        } catch (error) {
            const errorMessage: AiMessage = { sender: 'ai', text: 'Lo siento, ocurrió un error. Por favor, inténtalo de nuevo.' };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleSend();
        }
    }

    return (
        <div className="flex flex-col h-full bg-white rounded-lg shadow">
            <div className="p-4 border-b">
                <h2 className="text-xl font-bold text-slate-800">Asistente Veterinario IA</h2>
                <p className="text-sm text-slate-500">
                    Haz preguntas sobre {sow ? `la Cerda ${sow.earTag}` : `la granja seleccionada`}.
                </p>
            </div>
            <div className="flex-1 p-4 space-y-4 overflow-y-auto">
                {messages.map((msg, index) => (
                    <div key={index} className={`flex items-start gap-3 ${msg.sender === 'user' ? 'justify-end' : ''}`}>
                        {msg.sender === 'ai' && <div className="flex-shrink-0 w-8 h-8 bg-sky-100 text-sky-600 rounded-full flex items-center justify-center"><AiIcon className="w-5 h-5" /></div>}
                        <div className={`max-w-md p-3 rounded-lg ${msg.sender === 'user' ? 'bg-sky-500 text-white' : 'bg-slate-100 text-slate-800'}`}>
                             <div className="prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: msg.text.replace(/\n/g, '<br />') }} />
                        </div>
                    </div>
                ))}
                {isLoading && (
                     <div className="flex items-start gap-3">
                        <div className="flex-shrink-0 w-8 h-8 bg-sky-100 text-sky-600 rounded-full flex items-center justify-center"><AiIcon className="w-5 h-5" /></div>
                        <div className="max-w-md p-3 rounded-lg bg-slate-100 text-slate-800">
                            <LoadingSpinner className="w-5 h-5 text-sky-600" />
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>
            <div className="p-4 border-t bg-slate-50 rounded-b-lg">
                <div className="relative">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Ej: Analizar la salud reproductiva de esta cerda..."
                        className="w-full px-4 py-2 pr-20 text-slate-700 bg-white border border-slate-300 rounded-full focus:outline-none focus:ring-2 focus:ring-sky-500"
                        disabled={isLoading}
                    />
                    <button
                        onClick={handleSend}
                        className="absolute right-1 top-1/2 -translate-y-1/2 px-4 py-1.5 bg-sky-600 text-white rounded-full text-sm font-semibold hover:bg-sky-700 disabled:bg-sky-300 transition-colors"
                        disabled={isLoading || !input.trim()}
                    >
                        Enviar
                    </button>
                </div>
            </div>
        </div>
    );
};