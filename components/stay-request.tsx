'use client';

import { MessageCircle, Phone, X } from 'lucide-react';
import {
  createContext,
  use,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import { whatsappHref } from '@/src/config/chapters';
import { property } from '@/src/config/property';
import type { Dictionary } from '@/src/i18n/dictionaries';
import {
  calendarDay,
  emptyStay,
  nextDay,
  nightsLabel,
  readStay,
  stayMessage,
  withArrival,
  type StayDraft,
  type StayProblem,
} from '@/src/lib/stay-request';

type StayRequest = {
  copy: Dictionary['request'];
  draft: StayDraft;
  setDraft: (draft: StayDraft) => void;
  open: () => void;
};

const StayRequestContext = createContext<StayRequest | null>(null);

function useStayRequest() {
  const value = use(StayRequestContext);
  if (!value) throw new Error('Stay request used outside its provider');
  return value;
}

const never = () => () => {};
/** The visitor's date; empty on the server, which cannot know it. */
function useToday() {
  return useSyncExternalStore(
    never,
    () => calendarDay(new Date()),
    () => '',
  );
}

/** Holds one draft for the whole page, so dates chosen in the sheet are still there at the end. */
export function StayRequestProvider({
  copy,
  children,
}: {
  copy: Dictionary['request'];
  children: React.ReactNode;
}) {
  const [draft, setDraft] = useState(emptyStay);
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const open = useCallback(() => {
    dialog.current?.showModal();
    // Not the first field: focusing a date field opens the phone's own picker.
    title.current?.focus();
  }, []);
  const value = useMemo(
    () => ({ copy, draft, setDraft, open }),
    [copy, draft, open],
  );

  return (
    <StayRequestContext value={value}>
      {children}
      <dialog
        ref={dialog}
        className="stay-sheet"
        aria-labelledby="stay-sheet-title"
      >
        <div className="stay-sheet-top">
          <h2 id="stay-sheet-title" ref={title} tabIndex={-1}>
            {copy.title}
          </h2>
          <form method="dialog">
            <button className="icon-button" aria-label={copy.close}>
              <X size={22} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </form>
        </div>
        <StayRequestForm />
      </dialog>
    </StayRequestContext>
  );
}

const problemField: Record<StayProblem, 'arrival' | 'departure'> = {
  arrival: 'arrival',
  past: 'arrival',
  departure: 'departure',
  order: 'departure',
};

export function StayRequestForm() {
  const { copy, draft, setDraft } = useStayRequest();
  const today = useToday();
  const id = useId();
  const [asked, setAsked] = useState(false);
  const reading = readStay(draft, today);
  // Missing dates are only pointed out after a try; wrong ones straight away.
  const problem =
    reading.kind === 'open' &&
    (asked || reading.problem === 'past' || reading.problem === 'order')
      ? reading.problem
      : null;
  const invalid = problem && problemField[problem];

  return (
    <form
      className="stay-form"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        setAsked(true);
        if (reading.kind === 'open')
          document
            .getElementById(`${id}-${problemField[reading.problem]}`)
            ?.focus();
      }}
    >
      <div className="stay-fields">
        <label className="stay-field" htmlFor={`${id}-arrival`}>
          <span>{copy.arrival}</span>
          <input
            id={`${id}-arrival`}
            type="date"
            min={today || undefined}
            value={draft.arrival}
            aria-invalid={invalid === 'arrival'}
            aria-describedby={`${id}-status`}
            onChange={(event) =>
              setDraft(withArrival(draft, event.target.value))
            }
          />
        </label>
        <label className="stay-field" htmlFor={`${id}-departure`}>
          <span>{copy.departure}</span>
          <input
            id={`${id}-departure`}
            type="date"
            min={draft.arrival ? nextDay(draft.arrival) : today || undefined}
            value={draft.departure}
            aria-invalid={invalid === 'departure'}
            aria-describedby={`${id}-status`}
            onChange={(event) =>
              setDraft({ ...draft, departure: event.target.value })
            }
          />
        </label>
        <label className="stay-field" htmlFor={`${id}-guests`}>
          <span>{copy.guests}</span>
          <select
            id={`${id}-guests`}
            value={draft.guests}
            onChange={(event) =>
              setDraft({ ...draft, guests: event.target.value })
            }
          >
            <option value="">{copy.guestsUnset}</option>
            {Array.from({ length: property.capacity.guests }, (_, index) => (
              <option key={index + 1} value={String(index + 1)}>
                {index + 1}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p id={`${id}-status`} className="stay-status" aria-live="polite">
        {problem
          ? copy.problems[problem]
          : reading.kind === 'ready'
            ? nightsLabel(reading.nights, copy.message)
            : ''}
      </p>
      {reading.kind === 'ready' ? (
        // A real link, not window.open: in-app browsers block the latter.
        <a
          className="button button-large"
          href={whatsappHref(
            property.contact.whatsappUrl,
            stayMessage(draft, reading.nights, copy.message),
          )}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle size={20} strokeWidth={1.5} aria-hidden="true" />
          {copy.send}
        </a>
      ) : (
        <button className="button button-large" type="submit">
          <MessageCircle size={20} strokeWidth={1.5} aria-hidden="true" />
          {copy.send}
        </button>
      )}
      <p className="stay-terms">{copy.terms}</p>
    </form>
  );
}

/** Opens the sheet; without JavaScript it still leads to the contact section. */
export function StayRequestLink({
  className = 'button',
  onOpen,
}: {
  className?: string;
  onOpen?: () => void;
}) {
  const { copy, open } = useStayRequest();
  return (
    <a
      className={className}
      href="#your-stay"
      onClick={(event) => {
        event.preventDefault();
        onOpen?.();
        open();
      }}
    >
      {copy.open}
    </a>
  );
}

/** Phones and tablets: from the end of the hero until the contact section arrives. */
export function ContactBar({ call }: { call: string }) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const hero = document.querySelector('.hero');
    const contact = document.getElementById('your-stay');
    if (!hero || !contact) return;
    let pastHero = false;
    let beforeContact = true;
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        if (target === hero) pastHero = !isIntersecting;
        else beforeContact = !isIntersecting && boundingClientRect.top > 0;
      }
      setShown(pastHero && beforeContact);
    });
    observer.observe(hero);
    observer.observe(contact);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`contact-bar ${shown ? 'is-shown' : ''}`} inert={!shown}>
      <StayRequestLink />
      <a
        className="contact-bar-call"
        href={property.contact.phoneHref}
        aria-label={`${call} ${property.contact.phone}`}
      >
        <Phone size={20} strokeWidth={1.6} aria-hidden="true" />
      </a>
    </div>
  );
}
