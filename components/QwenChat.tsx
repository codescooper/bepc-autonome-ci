'use client';
import { useRef, useState } from 'react';
import { portableChat, type ChatMessage } from '../lib/portable-local-ai';
import type { RichLesson } from '../lib/rich-lessons';
import { groundPilotQuery, isPilotLesson, pilotConversationQuery, pilotRuleReply, type CoursePassage } from '../lib/pilot-learning';
import { pilotPassages } from '../lib/pilot-corpus';
import PilotSources from './PilotSources';
import { usePortableAI } from '../lib/use-portable-ai';

type DisplayMessage = ChatMessage & { sources?: CoursePassage[]; origin?: 'qwen' | 'local' | 'rules' };

export default function QwenChat({ context, lesson }: { context: string; lesson: RichLesson }) {
  const model = usePortableAI();
  const pilot = isPilotLesson(lesson);
  const [messages, setMessages] = useState<DisplayMessage[]>([]);
  const [question, setQuestion] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const lock = useRef(false);
  const send = async () => {
    if (lock.current || (!pilot && model.status !== 'ready') || model.busy || !question.trim()) return;
    lock.current = true;
    setSending(true);
    setError('');
    const content = question.trim();
    const conversation: DisplayMessage[] = [...messages, { role: 'user', content }];
    try {
      const previousQuestion = messages.filter(message => message.role === 'user').at(-1)?.content || '';
      const searchQuery = pilotConversationQuery(content, previousQuestion);
      const grounding = isPilotLesson(lesson) ? groundPilotQuery(pilotPassages, searchQuery, lesson.id) : null;
      if (grounding && !grounding.sources.length) {
        setMessages([...conversation, { role: 'assistant' as const, origin: 'local' as const, content: 'Aucun passage pertinent trouvé dans les trois cours du pilote. Qwen n’a pas été appelé. Essaie un terme du cours dans la recherche locale.' }].slice(-12));
        setQuestion('');
        return;
      }
      const ruleReply = grounding ? pilotRuleReply(content, grounding.sources) : null;
      if (ruleReply || (grounding && model.status !== 'ready')) {
        setMessages([...conversation, { role: 'assistant' as const, origin: ruleReply ? 'rules' as const : 'local' as const, content: ruleReply || 'Voici les passages retrouvés dans les cours, sans génération. Tu peux les consulter ou activer Qwen pour demander une explication.', sources: grounding?.sources }].slice(-12));
        setQuestion('');
        return;
      }
      const reply = await portableChat(conversation, grounding?.context || context);
      setMessages([...conversation, { role: 'assistant' as const, content: reply, origin: 'qwen' as const, sources: grounding?.sources }].slice(-12));
      setQuestion('');
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Qwen est indisponible. Réessaie ou consulte le cours.');
    } finally { lock.current = false; setSending(false); }
  };
  return (
    <details className="qwenChat">
      <summary>Discuter avec Qwen</summary>
      <p>Qwen peut commettre des erreurs de calcul et de raisonnement, même avec les bonnes sources. Vérifie chaque conseil avec le cours ou ton professeur. Pose une question sur cette leçon. Les réponses sont générées sur cet appareil et peuvent contenir des erreurs. Cette discussion ne modifie pas tes résultats.</p>
      {isPilotLesson(lesson) && <p>Dans le pilote, Qwen reçoit les passages retrouvés dans les trois cours. Ils sont affichés avec sa réponse pour que tu puisses les vérifier.</p>}
      {model.status !== 'ready' && <p>{pilot ? 'La recherche et les réponses par règles restent disponibles sans modèle. Active Qwen pour demander une explication générée.' : 'Active Qwen avec le bouton ci-dessus pour commencer. Le cache du navigateur sera utilisé si le modèle y est disponible.'}</p>}
      <div className="qwenMessages" role="log" aria-label="Discussion avec Qwen" aria-live="polite">
        {messages.map((message, index) => <div className={'qwenMessage ' + message.role} key={index}><strong>{message.role === 'user' ? 'Toi' : message.origin === 'rules' ? 'Réponse du cours · règles' : message.origin === 'local' ? 'Recherche locale · sans génération' : 'Qwen · réponse expérimentale'}</strong><p>{message.content}</p>{message.sources && <PilotSources sources={message.sources} label={message.origin === 'qwen' ? 'Passages transmis à Qwen' : 'Sources de la réponse locale'}/>}</div>)}
      </div>
      <form onSubmit={event => { event.preventDefault(); void send(); }} aria-label="Poser une question à Qwen">
        <label htmlFor="qwen-question">Ta question à Qwen</label>
        <textarea id="qwen-question" rows={3} maxLength={1200} value={question} onChange={event => setQuestion(event.target.value)} placeholder="Explique-moi la différence entre masse et poids." disabled={sending} />
        <div className="qwenChatActions">
          <button type="submit" disabled={!question.trim() || (!pilot && model.status !== 'ready') || model.busy || sending}>{sending ? 'Qwen réfléchit…' : pilot && model.status !== 'ready' ? 'Rechercher une réponse dans le cours' : 'Envoyer à Qwen'}</button>
          <button type="button" disabled={!messages.length || sending} onClick={() => { setMessages([]); setError(''); }}>Effacer la discussion</button>
        </div>
      </form>
      <p role="status">{sending ? 'Réponse locale en cours. Cela peut prendre du temps selon l’appareil.' : model.busy ? 'Qwen analyse une autre demande. Patiente avant d’envoyer.' : ''}</p>
      {error && <p role="alert">{error} Ta question est conservée.</p>}
    </details>
  );
}
