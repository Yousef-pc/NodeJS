NodeJS combines multiple component.
// 1. V8 engine -> executes js
// But NodeJS is more than a V8 engine.
// So let's see what are the main runtime components that NodeJS has:
## main js thread
Whenever you are gonna create a normal NodeJS application, JS is gonna execute on one main js thread.
---> fs, timers, callbacks, promises, ... ---> only one particular callback is gonna run on this thread at a time. we call this thread, the "Main JS thread".

## v8 engine
v8 is the JS engine that is used by NodeJS.
what are its main responsibilities?
1. Parsing your JS 
2. Execute your JS
3. Managing call stack
4. heap memory and performing garbage collection
5. Optimize your executed code
the first 3 are very important

## node js core apis
fs
http
path
streams
buffers
process
timers
...

core apis -> some of them are written only in JS

## c++ bindings
this is going to connect your JS facing NodeJS apis to native functionality. it allows your JS code to communicate with something called "libuv", "os apis", "native libraries"
if we're gonna cover libuv only by itself, it's gonna take 2 hours. so these are gonna be overed deeply in part 3.

## libuv
this is a native library that's used by NodeJS.
what is it gonna proide?
1. event loop
2. worker thread pool
3. timers
4. async i/o handling
5. crossplatform abstractions

## os
os is gonna do your low-level work. such as:
reading files,
writing files,
tracking time, ...