import { CELEBRATION_EVENTS, WEDDING_DETAILS, type WeddingEvent } from '../data/wedding';

export function getGoogleCalendarUrl(event: WeddingEvent = CELEBRATION_EVENTS[1]): string {
  const title =
    event.id === 'vivah'
      ? `Wedding Ceremony: ${WEDDING_DETAILS.groom} & ${WEDDING_DETAILS.bride}`
      : `Haldi Ceremony: ${WEDDING_DETAILS.groom} & ${WEDDING_DETAILS.bride}`;

  const details =
    event.id === 'vivah'
      ? `Wedding celebration of ${WEDDING_DETAILS.groom} and ${WEDDING_DETAILS.bride}. Hosted by ${WEDDING_DETAILS.families.combined}.`
      : `Haldi ceremony for the wedding of ${WEDDING_DETAILS.groom} and ${WEDDING_DETAILS.bride}. Hosted by ${WEDDING_DETAILS.families.combined}.`;

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${event.calendarStartUTC}/${event.calendarEndUTC}`,
    details,
    location: WEDDING_DETAILS.venue.fullAddress,
    ctz: 'Asia/Kolkata',
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadIcsFile(event: WeddingEvent = CELEBRATION_EVENTS[1]): void {
  const title =
    event.id === 'vivah'
      ? `Wedding Ceremony - ${WEDDING_DETAILS.groom} & ${WEDDING_DETAILS.bride}`
      : `Haldi Ceremony - ${WEDDING_DETAILS.groom} & ${WEDDING_DETAILS.bride}`;

  const description = `${event.subtitle}\\nHosted by ${WEDDING_DETAILS.families.combined}\\nVenue: ${WEDDING_DETAILS.venue.fullAddress}`;

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Gaurav & Sadhan Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:gaurav-sadhan-${event.id}-2026@wedding-invite`,
    `DTSTAMP:20261201T000000Z`,
    `DTSTART:${event.calendarStartUTC}`,
    `DTEND:${event.calendarEndUTC}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${WEDDING_DETAILS.venue.fullAddress}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `gaurav-sadhan-${event.id}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
