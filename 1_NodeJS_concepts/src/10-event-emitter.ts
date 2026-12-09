// ============================================================================
// TOPIC: Event Emitter (Publish-Subscribe Pattern)
// ============================================================================

// Use case: One part of the app announces something happened, and other 
// parts listen for that announcement and react (e.g., user registers -> 
// send email, write log, notify services).

import EventEmitter from "node:events";

// 1. CREATE THE EMITTER INSTANCE
const appEvents = new EventEmitter();

type UserRegisterPayload = {
  id: number;
  email: string;
};

// 2. REGISTERING LISTENERS (.on)
// You can have multiple listeners for the same event.
// They will all fire in the order they were registered.
appEvents.on("user:registered", (user: UserRegisterPayload) => {
  console.log(`event listener: welcome, event sent to the user with email "${user.email}"`);
});

appEvents.on("user:registered", (user: UserRegisterPayload) => {
  console.log(`log listener: user ${user.id} with email "${user.email}" created.`);
});

// 3. THE .once() METHOD
// This listener will only run ONE time, no matter how many times you emit it.
appEvents.once("app.started", () => {
  console.log("once listener: app started");
});

// 4. EMITTING EVENTS
function registerUser(): void {
  const user: UserRegisterPayload = {
    id: 1,
    email: "example@email.com",
  };

  console.log("user saved");
  
  // Emit the event, passing the user object as the PAYLOAD
  appEvents.emit("user:registered", user);

  console.log("register user: event listeners completed.");
}

// Testing the .once() behavior
appEvents.emit("app.started"); // Runs the listener
appEvents.emit("app.started"); // Does nothing (listener was removed)

// Testing the .on() behavior
registerUser();

// ============================================================================
// REFERENCE NOTES: Event Emitter
// ============================================================================

/*
--- WHAT IS A PAYLOAD? ---
The data passed as the second argument to `.emit()`. It allows the listener 
to know *what* happened, not just *that* it happened.

--- .on() VS .once() ---
- `.on()`: Stays registered forever. Fires every time the event is emitted.
- `.once()`: Automatically unregisters itself after the first time it fires. 
  Useful for initialization events (like "app:started").

--- WHY NOT JUST CALL FUNCTIONS DIRECTLY? 👈 ---
If you just called `sendWelcomeEmail(user)` directly inside `registerUser()`, 
the function would be tightly coupled to the registration logic. 
By using an Event Emitter, `registerUser` just shouts "This happened!" and 
doesn't care who listens. You can add a "write to database" listener later 
without touching the `registerUser` code. This is called **Decoupling**.

--- PRODUCTION WARNING ---
Event Emitters run SYNCHRONOUSLY in Node.js. If a listener does heavy CPU work, 
it will block the Event Loop and delay the `.emit()` call from finishing.
*/