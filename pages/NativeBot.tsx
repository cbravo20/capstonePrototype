import React, { useState, useRef, useEffect, useCallback } from 'react';
import { GoogleGenAI, LiveServerMessage, Modality } from '@google/genai';
import Layout from '../components/Layout';
import { Mic, Radio, Square } from 'lucide-react';
import { createPcmBlob, decode, decodeAudioData } from '../services/liveApiUtils';

const NativeBot: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [status, setStatus] = useState<'idle' | 'connecting' | 'listening' | 'speaking'>('idle');
  const [currentTranslation, setCurrentTranslation] = useState<string>('¡Buenos días!');
  const [nativeTranslation, setNativeTranslation] = useState<string>("Guun xta' güii");
  const [error, setError] = useState<string | null>(null);

  // Audio Context Refs
  const inputAudioContextRef = useRef<AudioContext | null>(null);
  const outputAudioContextRef = useRef<AudioContext | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const scriptProcessorRef = useRef<ScriptProcessorNode | null>(null);
  const sourceNodeRef = useRef<MediaStreamAudioSourceNode | null>(null);
  
  // Session Refs
  const sessionPromiseRef = useRef<Promise<any> | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  // Check for API Key
  const apiKey = process.env.API_KEY;

  const disconnect = useCallback(() => {
    // Close session if possible (No explicit close method on promise, but we stop sending data)
    sessionPromiseRef.current = null;
    
    // Stop Microphone
    if (scriptProcessorRef.current) {
        scriptProcessorRef.current.disconnect();
        scriptProcessorRef.current = null;
    }
    if (sourceNodeRef.current) {
        sourceNodeRef.current.disconnect();
        sourceNodeRef.current = null;
    }
    if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach(track => track.stop());
        mediaStreamRef.current = null;
    }
    if (inputAudioContextRef.current) {
        inputAudioContextRef.current.close();
        inputAudioContextRef.current = null;
    }

    // Stop Speakers
    sourcesRef.current.forEach(source => source.stop());
    sourcesRef.current.clear();
    if (outputAudioContextRef.current) {
        outputAudioContextRef.current.close();
        outputAudioContextRef.current = null;
    }

    setIsActive(false);
    setStatus('idle');
  }, []);

  const connect = async () => {
    if (!apiKey) {
        setError("API Key missing. Cannot start Native Bot.");
        return;
    }

    try {
        setStatus('connecting');
        setError(null);

        // Initialize Audio Contexts
        inputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
        outputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
        
        // Get Mic Access
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaStreamRef.current = stream;

        // Initialize Gemini
        const ai = new GoogleGenAI({ apiKey });
        
        const sessionPromise = ai.live.connect({
            model: 'gemini-2.5-flash-native-audio-preview-12-2025',
            callbacks: {
                onopen: () => {
                    console.log("Gemini Live Session Opened");
                    setStatus('listening');

                    // Setup Audio Input Stream
                    if (!inputAudioContextRef.current) return;
                    
                    const source = inputAudioContextRef.current.createMediaStreamSource(stream);
                    sourceNodeRef.current = source;
                    
                    const processor = inputAudioContextRef.current.createScriptProcessor(4096, 1, 1);
                    scriptProcessorRef.current = processor;

                    processor.onaudioprocess = (e) => {
                        const inputData = e.inputBuffer.getChannelData(0);
                        const pcmBlob = createPcmBlob(inputData);
                        
                        // Send to Gemini
                        sessionPromiseRef.current?.then(session => {
                             session.sendRealtimeInput({ media: pcmBlob });
                        });
                    };

                    source.connect(processor);
                    processor.connect(inputAudioContextRef.current.destination);
                },
                onmessage: async (message: LiveServerMessage) => {
                    // Handle Audio Output
                    const audioData = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
                    if (audioData && outputAudioContextRef.current) {
                        setStatus('speaking');
                        
                        // Ensure time sync
                        nextStartTimeRef.current = Math.max(nextStartTimeRef.current, outputAudioContextRef.current.currentTime);
                        
                        const audioBuffer = await decodeAudioData(
                            decode(audioData),
                            outputAudioContextRef.current,
                            24000,
                            1
                        );

                        const source = outputAudioContextRef.current.createBufferSource();
                        source.buffer = audioBuffer;
                        source.connect(outputAudioContextRef.current.destination);
                        
                        source.addEventListener('ended', () => {
                            sourcesRef.current.delete(source);
                            // If no more sources, we might go back to listening visually, 
                            // though simpler to leave status generic or update based on VAD if available.
                            if (sourcesRef.current.size === 0) {
                                setStatus('listening');
                            }
                        });

                        source.start(nextStartTimeRef.current);
                        nextStartTimeRef.current += audioBuffer.duration;
                        sourcesRef.current.add(source);
                    }

                    // Handle Transcription (Visual Feedback)
                    // Note: In a real "Native Bot" specialized for translation, 
                    // we'd prompt the model to return JSON or structured text for the display.
                    // For this prototype, we rely on the Audio mainly.
                    if (message.serverContent?.modelTurn?.parts[0]?.text) {
                         // If text is available (rare in audio-only mode unless configured), update UI
                         setNativeTranslation(message.serverContent.modelTurn.parts[0].text);
                    }
                },
                onclose: () => {
                    console.log("Session closed");
                    disconnect();
                },
                onerror: (e) => {
                    console.error("Session error", e);
                    setError("Connection error.");
                    disconnect();
                }
            },
            config: {
                responseModalities: [Modality.AUDIO],
                systemInstruction: `You are a translator and teacher for the Triqui Bajo indigenous language of Mexico. 
                1. When I speak to you in English or Spanish, translate what I said into Triqui Bajo and speak it clearly.
                2. If you do not know the exact Triqui Bajo translation, provide the closest Mixtecan language equivalent and explain it is an approximation, or ask for the specific phrase.
                3. Be encouraging and helpful. 
                4. Your goal is to help me preserve this language.
                `,
            }
        });

        sessionPromiseRef.current = sessionPromise;
        setIsActive(true);

    } catch (err) {
        console.error("Failed to start", err);
        setError("Could not access microphone or API.");
        setStatus('idle');
    }
  };

  const handleToggle = () => {
    if (isActive) {
        disconnect();
    } else {
        connect();
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => disconnect();
  }, [disconnect]);

  return (
    <Layout showBack>
      <div className="flex flex-col h-full items-center px-6 pt-4 pb-12 justify-between">
        
        <div className="mb-4">
             <button className="bg-[#4a7a9f] text-white text-sm font-bold py-1 px-8 rounded-full shadow-sm">
             Native Bot
           </button>
        </div>

        <div className="w-full text-center flex-1 flex flex-col justify-center items-center gap-8">
            
            <div className="space-y-6">
                <div className="animate-fade-in-up">
                    <h3 className="text-xl font-medium text-slate-500 mb-2">You said:</h3>
                    <p className="text-2xl text-slate-800 font-semibold">{status === 'listening' ? "..." : currentTranslation}</p>
                </div>

                <div className="w-full h-px bg-slate-200"></div>

                <div className="animate-fade-in-up delay-100">
                     <h3 className="text-xl font-medium text-slate-500 mb-2">Translation:</h3>
                     <p className="text-4xl font-bold text-slate-900 leading-tight">{nativeTranslation}</p>
                </div>
            </div>

            {error && (
                <div className="bg-red-50 text-red-600 px-4 py-2 rounded-lg text-sm mt-4">
                    {error}
                </div>
            )}
        </div>

        {/* Tap Button */}
        <div className="flex flex-col items-center">
            <button
                onClick={handleToggle}
                className={`w-24 h-24 rounded-full flex flex-col items-center justify-center transition-all duration-300 shadow-xl border-4 ${
                    isActive 
                    ? 'bg-red-500 border-red-200 animate-pulse' 
                    : 'bg-black border-slate-200 hover:scale-105 active:scale-95'
                }`}
            >
                {isActive ? (
                    <Square className="w-8 h-8 text-white fill-current" />
                ) : (
                    <div className="text-white flex flex-col items-center justify-center">
                         <span className="text-lg font-bold">Tap</span>
                    </div>
                )}
            </button>
            <p className="mt-4 text-slate-400 font-medium text-sm">
                {status === 'connecting' && 'Connecting...'}
                {status === 'listening' && 'Listening... Speak now'}
                {status === 'speaking' && 'Speaking...'}
                {status === 'idle' && 'Tap to speak'}
            </p>
        </div>

      </div>
    </Layout>
  );
};

export default NativeBot;