import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  calendarDay,
  nextDay,
  readStay,
  stayMessage,
  withArrival,
} from './stay-request.ts';

const today = '2027-06-01';
const copy = {
  dates: 'Stay from {arrival} to {departure} ({nights}).',
  guests: 'We are {guests}.',
  close: 'Is it free?',
  night: 'night',
  nights: 'nights',
};
const draft = (arrival, departure, guests = '') => ({
  arrival,
  departure,
  guests,
});

void test('names the first thing missing or wrong', () => {
  const problem = (stay) => readStay(stay, today).problem;
  assert.equal(problem(draft('', '')), 'arrival');
  assert.equal(problem(draft('2027-05-31', '2027-06-04')), 'past');
  assert.equal(problem(draft('2027-06-10', '')), 'departure');
  assert.equal(problem(draft('2027-06-10', '2027-06-10')), 'order');
  assert.equal(problem(draft('2027-06-10', '2027-06-08')), 'order');
});

void test('counts nights across a month end and the spring clock change', () => {
  assert.deepEqual(readStay(draft('2027-06-29', '2027-07-02'), today), {
    kind: 'ready',
    nights: 3,
  });
  assert.equal(
    readStay(draft('2027-03-27', '2027-03-29'), '2027-01-01').nights,
    2,
  );
});

void test('a stay may start today', () => {
  assert.equal(readStay(draft(today, '2027-06-02'), today).kind, 'ready');
});

void test('writes a finished message, with guests only when given', () => {
  assert.equal(
    stayMessage(draft('2027-07-12', '2027-07-15', '8'), 3, copy),
    'Stay from 12.07.2027 to 15.07.2027 (3 nights). We are 8. Is it free?',
  );
  assert.equal(
    stayMessage(draft('2027-07-12', '2027-07-13'), 1, copy),
    'Stay from 12.07.2027 to 13.07.2027 (1 night). Is it free?',
  );
});

void test('moving the arrival past the departure clears the departure', () => {
  const stay = draft('2027-07-12', '2027-07-15', '8');
  assert.equal(withArrival(stay, '2027-07-13').departure, '2027-07-15');
  assert.equal(withArrival(stay, '2027-07-15').departure, '');
  assert.equal(withArrival(stay, '2027-07-20').guests, '8');
});

void test('day helpers use the calendar, not the clock', () => {
  assert.equal(calendarDay(new Date(2027, 0, 5, 0, 10)), '2027-01-05');
  assert.equal(calendarDay(new Date(2027, 0, 5, 23, 50)), '2027-01-05');
  assert.equal(nextDay('2027-12-31'), '2028-01-01');
});
