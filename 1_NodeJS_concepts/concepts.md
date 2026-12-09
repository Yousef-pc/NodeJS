## node.js is JS rumtime. (runtime is a place where your run some code)

In node.js your JS runs outside the browser. (On your computer or server)

Node.js uses something called V8. Whcih is the same JS engine that google chrome uses. Node.js has some extra capabilities compared to normal JS in browsers.

When you install Node.js, it is recommended to use the LTS (Long Time Support) version.

## npm is Node Package Manager

It will help you install packages, it is going to help you run you project scripts, and it will help you manage your dependencies using package.json.

## dependencies

Dependencies is something needed when the app is running. ---> something that you use when you are running actual code.
Dev-Dependencies is something needed when we are developing or we are building. ---> something you use to run, compile, or check your code with. not something you need when you are running that particular code in production.

we call dependencies and "runtime packages"

## folder structure

Whenever you are creating a new file or folder, ask this: is it holding  any responsibility?

For example: inside your "utils" folder, you cannot put any routing related logic.

Let's suppose this: you are mixing your "service" and "db" logic. ---> This is not a proper folder structure!
Or suppose: you are creating a routing, and in it, you are using service logic. ---> This is also BAD practice.

You should always have one entry file or one root file. Such as: src/index.ts ---> This file should have the information of your entire source code.

## Core Modules
process object, path module, file system module, event loop basics, callback promise async/await (too important), event emitter, buffers, crypto module, error handling, streams

What we are not going to cover: worker threads, child process + some very advanced level concepts ---> They will be covered in NodeJS part 3 (pure NodeJS advanced module)