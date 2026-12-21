/** What the visitor has filled in so far. Dates are `YYYY-MM-DD`, or empty. */
export type StayDraft = {
  arrival: string;
  departure: string;
  /** Empty until the visitor says how many; the message then leaves it out. */
  guests: string;
};

export const emptyStay: StayDraft = { arrival: '', departure: '', guests: '' };

export type StayProblem = 'arrival' | 'departure' | 'past' | 'order';

export type StayReading =
  | { kind: 'ready'; nights: number }
  | { kind: 'open'; problem: StayProblem };

/** Sentence patterns of the enquiry, one per language. */
export type StayMessageCopy = {
  /** Holds {arrival}, {departure} and {nights}. */
  dates: string;
  /** Holds {guests}; added only when the visitor gave a number. */
  guests: string;
  close: string;
  night: string;
  nights: string;
};

const day = 24 * 60 * 60 * 1000;

function nightsBetween(arrival: string, departure: string) {
  return Math.round((Date.parse(departure) - Date.parse(arrival)) / day);
}

/** The visitor's own calendar day; the UTC date would be wrong around midnight. */
export function calendarDay(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${String(date.getDate()).padStart(2, '0')}`;
}

export function nextDay(iso: string) {
  return new Date(Date.parse(iso) + day).toISOString().slice(0, 10);
}

/** Says whether the dates can be sent, or names the first thing to put right. */
export function readStay(draft: StayDraft, today: string): StayReading {
  if (!draft.arrival) return { kind: 'open', problem: 'arrival' };
  if (draft.arrival < today) return { kind: 'open', problem: 'past' };
  if (!draft.departure) return { kind: 'open', problem: 'departure' };
  const nights = nightsBetween(draft.arrival, draft.departure);
  if (nights < 1) return { kind: 'open', problem: 'order' };
  return { kind: 'ready', nights };
}

/** A departure that no longer follows the arrival is cleared rather than guessed. */
export function withArrival(draft: StayDraft, arrival: string): StayDraft {
  const stillFollows = !arrival || draft.departure > arrival;
  return { ...draft, arrival, departure: stillFollows ? draft.departure : '' };
}

export function nightsLabel(nights: number, copy: StayMessageCopy) {
  return `${nights} ${nights === 1 ? copy.night : copy.nights}`;
}

/** 12.07.2027: read the same way in both languages, and by the owner. */
function writtenDate(iso: string) {
  return iso.split('-').reverse().join('.');
}

export function stayMessage(
  draft: StayDraft,
  nights: number,
  copy: StayMessageCopy,
) {
  const dates = copy.dates
    .replace('{arrival}', writtenDate(draft.arrival))
    .replace('{departure}', writtenDate(draft.departure))
    .replace('{nights}', nightsLabel(nights, copy));
  const guests = draft.guests && copy.guests.replace('{guests}', draft.guests);
  return [dates, guests, copy.close].filter(Boolean).join(' ');
}
