import type { IncidentKind, ItemType, StationType, TaskKind } from '../core/types';

// All the game's copy lives here (Rioplatense Spanish, voseo).
export const TEXTS: {
  title: string;
  tagline: string;
  controls: string[];
  startButton: string;
  replayButton: string;
  agentReady: string;
  stations: Record<StationType, string>;
  items: Record<ItemType, string>;
  tasks: Record<TaskKind, string>;
  incidents: Record<IncidentKind, string>;
  results: {
    title: string;
    completed: string;
    expired: string;
    incidents: string;
    best: string;
    newRecord: string;
    starsLabel: string;
    byStars: [string, string, string, string];
  };
} = {
  title: 'Overcommitted',
  tagline: 'Cinco minutos en la vida de alguien que dijo que sí a todo.',
  controls: [
    'WASD: moverte',
    'Espacio: agarrar / dejar (tocá) o trabajar (mantené)',
    'Flechas: apagar incendios (los reales y los de npm)',
  ],
  startButton: 'Jugar',
  replayButton: 'Jugar de nuevo',
  agentReady: '¡MERGEAME!',
  stations: {
    notebook: 'Notebook',
    agent: 'Agente IA',
    coffee: 'Cafetera',
    study: 'Estudio',
    interview: 'Entrevistas',
    linkedin: 'LinkedIn',
    counter: 'Mesa',
  },
  items: {
    prompt: 'Prompt listo',
    pr: 'PR para revisar',
    englishNotes: 'Apuntes de inglés',
    frameworkNotes: 'Apuntes del framework',
  },
  // A card fits 3 lines of 11 characters, so no word can be longer than that.
  tasks: {
    clientBug: '"Es un toque"',
    sideFeature: 'Otra app de tareas',
    englishInterview: 'English B2 (mentira)',
    spanishInterview: '¿Dónde te ves en 5 años?',
    techTest: 'Challenge de 2 horas (son 8)',
    jobApplication: 'Junior con 10 años de exp.',
  },
  incidents: {
    fire: 'Abriste Docker y Chrome a la vez. Fuego.',
    npmVuln: 'npm audit fix --force (que Dios nos ayude)',
    // The agents stand 64 px apart: past 13 characters per line, two neighbors' texts overlap.
    hallucination: '"¡Tenés\nrazón! Borré\nproducción."',
  },
  results: {
    title: 'Se terminó la jornada',
    completed: 'Tareas completadas',
    expired: 'Quedaron para el próximo sprint',
    incidents: 'Incidentes resueltos',
    best: 'Tu mejor puntaje',
    newRecord: '¡Nuevo récord!',
    starsLabel: 'de 3 estrellas',
    byStars: [
      '"Por el momento avanzamos con otros perfiles."',
      'Compiló. Con 214 warnings, pero compiló.',
      'LGTM. Nadie lo leyó, pero LGTM.',
      'Deployaste un viernes y no explotó nada. Leyenda.',
    ],
  },
};
