// // // // setTimeout(() => {
// // // //     console.log("One");

// // // //     setTimeout(() => {
// // // //         console.log("Two");

// // // //         setTimeout(() => {
// // // //             console.log("Three");

// // // //             setTimeout(() => {
// // // //                 console.log("Four");

// // // //                 setTimeout(() => {
// // // //                     console.log("Five");

// // // //                     setTimeout(() => {
// // // //                         console.log("Six");

// // // //                         setTimeout(() => {
// // // //                             console.log("Seven");
// // // //                         }, 1000);

// // // //                     }, 1000);

// // // //                 }, 1000);

// // // //             }, 1000);

// // // //         }, 1000);

// // // //     }, 1000);

// // // // }, 1000);setTimeout(() => {
// // // //     console.log("One");

// // // //     setTimeout(() => {
// // // //         console.log("Two");

// // // //         setTimeout(() => {
// // // //             console.log("Three");

// // // //             setTimeout(() => {
// // // //                 console.log("Four");

// // // //                 setTimeout(() => {
// // // //                     console.log("Five");

// // // //                     setTimeout(() => {
// // // //                         console.log("Six");

// // // //                         setTimeout(() => {
// // // //                             console.log("Seven");
// // // //                         }, 1000);

// // // //                     }, 1000);

// // // //                 }, 1000);

// // // //             }, 1000);

// // // //         }, 1000);

// // // //     }, 1000);

// // // // }, 1000);

// // // // const myPromise = new Promise((resolve, reject) => {
// // // //     const username = "ptomer40";
// // // //     const password = "123456";

// // // //     if (username === "ptomer40" && password === "123456") {
// // // //         resolve("Success");
// // // //     } else {
// // // //         reject("Username or password incorrect");
// // // //     }
// // // // });

// // // // myPromise
// // // //     .then((msg) => {
// // // //         console.log(msg);
// // // //     })
// // // //     .catch((msg) => {
// // // //         console.log(msg);
// // // //     })
// // // //     .finally(() => {
// // // //         console.log("All done");
// // // //     });

// // // const myPromise = new Promise((resolve, reject) => {
// // //     const username = "ptomer40";
// // //     const password = "123456";

// // //     if (username === "ptomer40" && password === "123456") {
// // //         resolve("Success");
// // //     } else {
// // //         reject("Username or password incorrect");
// // //     }
// // // });

// // // myPromise
// // //     .then((msg) => {
// // //         console.log(msg);
// // //     })
// // //     .catch((msg) => {
// // //         console.log(msg);
// // //     })
// // //     .finally(() => {
// // //         console.log("All done");
// // //     });

// // const mypromise = new Promise((resolve, reject) => {
// //     const username = "ptomer40";
// //     const password = "123456";

// //     if (username == "ptomer40" && password == "123456") {
// //         resolve("success");
// //     } else {
// //         reject("username or password incorrect");
// //     }
// // });

// // mypromise.then((msg) => {
// //     console.log(msg);
// // }).catch((msg) => {
// //     console.log(msg);
// // }).finally(() => {
// //     console.log("All done");
// // });
// // async function handleData() {
// //     try {
// //         const msg = await mypromise;
// //         console.log(msg);
// //     } catch (err) {
// //         console.log(err);
// //     } finally {
// //         console.log("All Done");
// //     }
// // }

// // handleData();

// const mypromise=new Promise((resolve, reject)=>{
//     const username="adi717";
//     const password="12345";
//     if(username=="adi717" && password=="12345"){
//         resolve("success");
//     }
//     else{
//         reject("username and password are incorrect")
//     }
// })

// // mypromise.then((msg)=>{
// //     console.log(msg)
// // }).catch((msg)=>{
// //     console.log(msg)
// // }).finally(()=>{
// //     console.log("All done")
// // })

// async function handleData(){
//     try{
//         console.log("HI")
//         const msg=await mypromise;
//         console.log(msg)
//         console.log("Hello")
//     }catch(msg){
//         console.log(msg)
//     }finally{
//         console.log("All done")
//     }
// }
// handleData();

const mypromise = new Promise((resolve, reject) => {
    const username = "aditi730";
    const password = "123456";

    if (username === "aditi730" && password === "123456") {
        resolve("Success");
    } else {
        reject("Username or Password Incorrect");
    }
});
const promise2 = new Promise((resolve) => {
    setTimeout(() => {
        resolve("Promise 2 Completed");
    }, 1000);
});
async function handlePromises() {
    try {
        const result1 = await mypromise;
        console.log(result1);

        const result2 = await promise2;
        console.log(result2);
    } catch (err) {
        console.log(err);
    }
}

handlePromises();