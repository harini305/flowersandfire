// Small shared helpers: Gili Air time, enquiry pre-fill and schedule events.

export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

// Gili Air runs on WITA (Asia/Makassar, GMT+8).
export function giliNow() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Makassar', weekday: 'long', hour: '2-digit', minute: '2-digit', hour12: false,
  }).formatToParts(new Date());
  const get = (t) => parts.find((p) => p.type === t)?.value;
  return { day: get('weekday'), minutes: Number(get('hour')) * 60 + Number(get('minute')) };
}

// "7.00 - 8.00", "17.00 - 18.00", "6.15 - 7.30 pm", "11.00am - 12.15 pm" -> start/end in minutes.
export function parseRange(range) {
  const pm = /pm/i.test(range);
  const nums = range.replace(/am|pm/gi, '').split('-').map((s) => s.trim());
  const toMin = (s, isEnd) => {
    let [h, m] = s.split('.').map(Number);
    if (pm && h < 12 && !(range.toLowerCase().includes('am') && !isEnd)) h += 12;
    return h * 60 + (m || 0);
  };
  return { start: toMin(nums[0], false), end: toMin(nums[1], true) };
}

export function sortedDay(list) {
  return [...list].sort((a, b) => parseRange(a.time).start - parseRange(b.time).start);
}

// Index of the class happening now, or the next one today; -1 when the day is over.
export function nowNextIndex(list, minutes) {
  for (let i = 0; i < list.length; i++) {
    if (minutes < parseRange(list[i].time).end) return i;
  }
  return -1;
}

export function enquire(topic, message = '') {
  window.dispatchEvent(new CustomEvent('ff:enquire', { detail: { topic, message } }));
  document.getElementById('visit')?.scrollIntoView({ behavior: 'smooth' });
}

export function openSchedule(detail) {
  window.dispatchEvent(new CustomEvent('ff:schedule', { detail }));
  document.getElementById('schedule')?.scrollIntoView({ behavior: 'smooth' });
}
