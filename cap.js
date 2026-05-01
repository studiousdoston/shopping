/* Asynchronous function: Callback vs Async vs Promise

 DEFINE      CALL
 callback    function
 async       then/catch & async/await
 promise     then/catch & async/await

 */

// // Callback functions
//  function division(a ,b, callback){
//     if (b===0){
//         callback("Not divisable by zero", null);
//     }else{
//         callback(null, a%b);
//     }
//  }

//  console.log("Passed Here A");
//  division(10,3, function(err, data){
//     if(err) console.log("ERROR:", err);
//     else {
//         setInterval(() => {
//         console.log("RESULT:", data)
//         console.log("....")
//         }, 2000);  
//     }
//  });



 async function division(a ,b){
    if (b===0){
        throw new Error("Not divisable by zero");
    }else{
            return a%b;
    }
 }

 async function run(){
    let res = await division(10,3);
    console.log("RESULT 1", res);

    let res2 = await division(10,4);
    console.log("RESULT 2", res2);

    let res3= await division(20,7);
    console.log("RESULT 3", res3);
 }
 run()