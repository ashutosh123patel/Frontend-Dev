/*if i run this code  without "use strict"

The function demo(a, a) runs even though parameters are duplicated.

total = 10 creates a global variable automatically.

delete total fails silently (delete cannot remove variables).

No errors are thrown. */


// and 

/* if i run this code with "use strict"

The code throws errors immediately:

Duplicate parameter name
function demo(a, a)  SyntaxError: Duplicate parameter not allowed

Undeclared variable
total = 10  ReferenceError: total is not defined

Illegal delete operation
Variables cannot be deleted in strict mode.
 */



/*Why strict mode makes these illegal

Strict mode:

forbids duplicate function parameters

does not allow automatic global variable creation

prevents deleting normal variables

forces cleaner, safer, predictable behavior */


// Now this is the correct code 
"use strict";

function demo(a,b){
    let total = 10;
    return total;
}

console.log(demo(5,10));
