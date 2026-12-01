function daysAgo(n) {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() - n);
  return d.toISOString().slice(0, 10);
}

export const PUZZLES = [
  { id: 1, date: daysAgo(4), type: 'riddle', question: "What has keys but can't open locks?", answer: 'piano', hint: 'It makes music.' },
  { id: 2, date: daysAgo(3), type: 'scramble', question: 'Unscramble this word: LZUPEZ', answer: 'puzzle', hint: "You're solving one right now." },
  { id: 3, date: daysAgo(2), type: 'logic', question: "If two's company and three's a crowd, what are four and five?", answer: 'nine', hint: 'Try adding.' },
  { id: 4, date: daysAgo(1), type: 'riddle', question: 'I speak without a mouth and hear without ears. What am I?', answer: 'echo', hint: 'Shout into a canyon.' },
  { id: 5, date: daysAgo(0), type: 'riddle', question: 'What gets wetter the more it dries?', answer: 'towel', hint: 'You use it after a shower.' },
];

export function getTodaysPuzzle() {
  return PUZZLES.find((p) => p.date === daysAgo(0));
}

export function getPastPuzzles() {
  return PUZZLES.filter((p) => p.date < daysAgo(0)).sort((a, b) => b.date.localeCompare(a.date));
}

