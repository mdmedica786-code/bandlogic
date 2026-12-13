/**
 * Official Goethe-Zertifikat Multi-Level (A1, A2, B1, B2, C1) Grading Rules & Specifications
 */

export const GOETHE_LEVEL_SPECS = {
  A1: {
    key: 'A1',
    label: 'Goethe-Zertifikat A1',
    subLabel: 'Start Deutsch 1',
    lesen: {
      timeMinutes: 25,
      totalQuestions: 15,
      maxRaw: 15,
      partsCount: 3,
      passRaw: 9,
    },
    hoeren: {
      timeMinutes: 20,
      totalQuestions: 15,
      maxRaw: 15,
      partsCount: 3,
      passRaw: 9,
    },
    schreiben: {
      timeMinutes: 20,
      partsCount: 2,
      maxPoints: 100,
    },
    sprechen: {
      timeMinutes: 15,
      partsCount: 3,
      maxPoints: 100,
    },
  },
  A2: {
    key: 'A2',
    label: 'Goethe-Zertifikat A2',
    subLabel: 'Grundlegende Kenntnisse',
    lesen: {
      timeMinutes: 30,
      totalQuestions: 20,
      maxRaw: 20,
      partsCount: 4,
      passRaw: 12,
    },
    hoeren: {
      timeMinutes: 30,
      totalQuestions: 20,
      maxRaw: 20,
      partsCount: 4,
      passRaw: 12,
    },
    schreiben: {
      timeMinutes: 30,
      partsCount: 2,
      maxPoints: 100,
    },
    sprechen: {
      timeMinutes: 15,
      partsCount: 3,
      maxPoints: 100,
    },
  },
  B1: {
    key: 'B1',
    label: 'Goethe-Zertifikat B1',
    subLabel: 'Selbstständige Sprachverwendung',
    lesen: {
      timeMinutes: 65,
      totalQuestions: 30,
      maxRaw: 30,
      partsCount: 5,
      passRaw: 18,
    },
    hoeren: {
      timeMinutes: 40,
      totalQuestions: 30,
      maxRaw: 30,
      partsCount: 4,
      passRaw: 18,
    },
    schreiben: {
      timeMinutes: 60,
      partsCount: 3,
      maxPoints: 100,
    },
    sprechen: {
      timeMinutes: 15,
      partsCount: 3,
      maxPoints: 100,
    },
  },
  B2: {
    key: 'B2',
    label: 'Goethe-Zertifikat B2',
    subLabel: 'Fortgeschrittenes Deutsch',
    lesen: {
      timeMinutes: 65,
      totalQuestions: 30,
      maxRaw: 30,
      partsCount: 5,
      passRaw: 18,
    },
    hoeren: {
      timeMinutes: 40,
      totalQuestions: 30,
      maxRaw: 30,
      partsCount: 4,
      passRaw: 18,
    },
    schreiben: {
      timeMinutes: 75,
      partsCount: 2,
      maxPoints: 100,
    },
    sprechen: {
      timeMinutes: 15,
      partsCount: 2,
      maxPoints: 100,
    },
  },
  C1: {
    key: 'C1',
    label: 'Goethe-Zertifikat C1',
    subLabel: 'Fachkundige Sprachkenntnisse',
    lesen: {
      timeMinutes: 70,
      totalQuestions: 22,
      maxRaw: 22,
      partsCount: 3,
      passRaw: 14,
    },
    hoeren: {
      timeMinutes: 40,
      totalQuestions: 20,
      maxRaw: 20,
      partsCount: 2,
      passRaw: 12,
    },
    schreiben: {
      timeMinutes: 80,
      partsCount: 2,
      maxPoints: 100,
    },
    sprechen: {
      timeMinutes: 15,
      partsCount: 2,
      maxPoints: 100,
    },
  },
};

/**
 * Level-aware scoring for Goethe Reading and Listening modules.
 */
export function calculateGoetheReadingListeningScore(rawCorrect, level = 'B1', module = 'lesen') {
  const spec = GOETHE_LEVEL_SPECS[level] || GOETHE_LEVEL_SPECS.B1;
  const maxRaw = spec[module]?.maxRaw || 30;
  const passRaw = spec[module]?.passRaw || 18;

  const raw = Math.max(0, Math.min(maxRaw, parseInt(rawCorrect, 10) || 0));
  const points100 = Math.min(100, Math.round((raw / maxRaw) * 100));
  const passed = raw >= passRaw && points100 >= 60;

  return {
    raw,
    maxRaw,
    points100,
    passed,
    level,
    praedikat: getPraedikat(points100),
  };
}

export function getPraedikat(scoreOutOf100) {
  const s = Math.round(scoreOutOf100);
  if (s >= 90) return { key: 'sehr_gut', label: 'Sehr gut', badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-300' };
  if (s >= 80) return { key: 'gut', label: 'Gut', badgeClass: 'bg-blue-100 text-blue-800 border-blue-300' };
  if (s >= 70) return { key: 'befriedigend', label: 'Befriedigend', badgeClass: 'bg-amber-100 text-amber-800 border-amber-300' };
  if (s >= 60) return { key: 'ausreichend', label: 'Ausreichend (Bestanden)', badgeClass: 'bg-orange-100 text-orange-800 border-orange-300' };
  return { key: 'nicht_bestanden', label: 'Nicht bestanden', badgeClass: 'bg-rose-100 text-rose-800 border-rose-300' };
}
