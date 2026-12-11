all of these stuff we are learning here, are making you ready for part 3.

blocking is gonna block you're main thread from continuing until a specific code is finsihed been proccessed.
non-blocking is gonna start the operation, but it's gonna regain control before the final result been available.

readFileSync -> sync operation -> blocking
readFile -> async operation -> non-blocking