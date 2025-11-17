//1. ans 
/*  the predicted output will be 
undefined
undefined 
and this all happen because In outer(), var count is hoisted  value becomes undefined until assignment.

In inner(), its own var count is also hoisted  hides the outer count → again undefined.

So both console.log(count) print undefined.
*/


//2. ans 
/*How hoisting creates separate memory contexts

outer() has its own execution context with count = undefined (hoisted).

inner() also creates a new execution context with a different count = undefined.

Inner's count shadows outer's variable.

That's why both logs read undefined. */

//3. Ans 
/*Converting inner function to arrow

Arrow functions do not get hoisted like normal functions.
They must be defined before use.

Fixed arrow version:
"use strict";

function outer(){
    console.log(count);
    var count = 5;

    const inner = () => {
        console.log(count);
        var count = 10;
    };

    inner();
}

outer();
  

this wiil still print the same out put Because var count inside inner is still hoisted and shadows the outer count.
*/


//4. Ans 
/*Debug session & call stack flow

When you debug in VS Code:

Call stack looks like:

outer() is pushed

inner() is pushed

inner() finishes → popped

outer() finishes → popped

Watch variables inside debugger:

Before assignments:

outer → count: undefined

inner → count: undefined

This clearly shows hoisting and shadowing. */


// Now the currect code is given below 
"use strict";
function outer(){
    console.log(count);
    var count = 5;

    const inner = () => {
        console.log(count);
        var count = 10;
    };

    inner();
}

outer();





