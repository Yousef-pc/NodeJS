normal NodeJS process -> one main JS thread
so the basic idea is that if you have a machine that has a CPU with multiple cores, the JS main thread cannot use all of them.
that's when cluster comes in. cluster is gonna solve this problem by starting multiple NodeJS worker processes.

each and every worker process that we have, is gonna:
own its own NodeJS runtime
have its own V8 engine
have its own event loop
have its own main js thread
have its own memory

this is gonna allow several NodeJS processes to run in parallel.

![img of how cluster works](image.png)