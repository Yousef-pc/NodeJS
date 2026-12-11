## libuv is a native library used by NodeJS

it's gonna help NodeJS handling async operations accross different os systems.

event loop
worker thread pool
timers
async i/o operations

v8 does not provide:
fs operations
network socket handling
timers
general event loop for NodeJS APIs

so NodeJS needs something else to handle these things.
so NodeJS needs another layer to coordinate this runtime. (all of the above examples are runtime features). all of these features are provided with the libuv native library.

event loop is gonna check for:
completed i/o operations
timers -> if some timers are in ready state
pending callbacks
socket activity

this is one of the most important responsibilities libuv has, which is to provide the event loop feature.

thread pool:
libuv provides a shared worker thread pool
this pool is used only by the operations that cannot be handled efficiently.
for example, suppose you have a project in which you have:
very fs operations, or very cryptographic operations, or very compression related work. this is where we need this thread pool.

timers:
libuv is gonna help NodeJS to track those timers and "is gonna determine when the timer is eligible to execute (important)".
for example:
timer -> 5 sec delay -> doesn't mean the JS is gonna sleep on the main thread
instead, runtime is gonna record the timer, and then it's gonna continue proccessing other tasks. once the timer becomes eligible to execute (which is determined by libuv), it's gonna be executed on the main thread.
libuv also communicates with our OS APIs. such as:
file related operations, process handling, timing, asynchronous, ...