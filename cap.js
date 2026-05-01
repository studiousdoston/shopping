/* Asynchronous function: Callback vs Async vs Promise

 DEFINE      CALL
 callback    function
 async       then/catch
 promise     then/catch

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
    return new Promise((resolve, reject) =>{
        if (b===0){
            reject("Not divisable by zero");
        }else{
            setTimeout(()=>{
                resolve(a%b);
            }, 2000)    
        }
    })
   
 }
 division(10,3).then(data => {
    console.log("RESULT:", data)
    console.log("....!")
 }).catch(err =>{
    console.log("ERROR:", err)

 })
