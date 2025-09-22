class Attendee {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }
}
class Event {
  constructor(eventName, date) {
    this.eventName = eventName;
    this.date = date;
    this.registeredAttendees = new Set();
  }
  register(attendee) {
    if (this.registeredAttendees.has(attendee.email)) {
      return false; // duplicate
    }
    this.registeredAttendees.add(attendee.email);
    return true; // new registration
  }
}

const EventManager = {
  events: new Map(),

  createEvent(event) {
    this.events.set(event.eventName, event);
  },

  getEventSummary: function(eventName) {
    if (!this || !this.events) {
      return "ERROR:INVALID_CONTEXT";
    }
    const event = this.events.get(eventName);
    if (event) {
      return `SUMMARY:${event.eventName}/${event.registeredAttendees.size}`;
    }
    return "ERROR:NOT_FOUND";
  }
};

const jsConf = new Event("JS Conference", "2025-12-01");
const pythonSummit = new Event("Python Summit", "2025-12-15");

EventManager.createEvent(jsConf);
EventManager.createEvent(pythonSummit);

const gargi = new Attendee("Gargi Saini", "gargi@gmail.com");
const harsh = new Attendee("Harsh Sharma", "harsh@example.com");

console.log(jsConf.register(gargi)); // true
console.log(jsConf.register(harsh)); // true
console.log(jsConf.register(gargi)); // false (duplicate)

console.log(pythonSummit.register(harsh)); // true

// Checking summaries
console.log(EventManager.getEventSummary("JS Conference")); 
console.log(EventManager.getEventSummary("Python Summit"));
console.log(EventManager.getEventSummary("Nonexistent Event"));
