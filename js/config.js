/* F Square Tech: every contact detail and integration switch lives here. */
window.FSQ_CONFIG = {
  email: 'fsquaretech01@gmail.com',
  phoneDisplay: '+234 810 844 6258',
  phone: '+2348108446258',
  whatsapp: '2348108446258',

  /* INQUIRY_ENDPOINT: a webhook URL (n8n, Make, Zapier, Formspree...).
     Empty = the visitor sends the inquiry from their own email or WhatsApp. */
  INQUIRY_ENDPOINT: '',

  /* BOOKING_API: URL of the Google Calendar backend (see .dev/handoff/BOOKING-HANDOFF.md).
     Empty = visitors pick a time and send you a Google Calendar invite plus a WhatsApp note. */
  BOOKING_API: '',

  booking: {
    daysAhead: 30,       // how far ahead people can book
    minNoticeHours: 12,  // earliest bookable time from now
    firstHour: 9,        // first slot of the day, in the visitor's own time
    lastHour: 18,        // no call may end after this hour
    stepMinutes: 30,
    weekdays: [1, 2, 3, 4, 5] // 0 = Sunday
  }
};
