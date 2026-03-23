//main.js
//资源争用
//创建包含4个线程的线程池
// const workers = [];
// for (let i = 0; i < 4; i++) {
//   workers.push(new Worker("./js/worker_sharedArrayBuffer2.js"));
// }
// //在最后一个工作者线程完成后打印最终值
// let count = 0;
// for (const worker of workers) {
//   worker.onmessage = function () {
//     if (++count === workers.length) {
//       console.log(`final buffer value: ${view[0]}`);
//     }
//   };
// }

// //初始化SharedArrayBuffer
// const buffer = new SharedArrayBuffer(4);
// //创建缓冲区视图
// const view = new Int32Array(buffer);
// //设置初始值
// view[0] = 1;
// //发送缓冲区给所有线程
// for (const worker of workers) {
//   worker.postMessage(buffer);
// }
      
//worker_sharedArrayBuffer2.js
// self.onmessage= ({data}) => { 
//   const view = new Int32Array(data);
//   console.log(`buffer in worker: ${view[0]}`);
//   //为共享缓冲区赋值
//   //执行100万次加操作
//   for(let i=0;i<1E6;i++) {
//     view[0]+=1;
//   }
//   //发送空消息，通知赋值完成
//   self.postMessage(null);
// };

//使用Atomics对象解决资源争用
self.onmessage= ({data}) => { 
  const view = new Int32Array(data);
  console.log(`buffer in worker: ${view[0]}`);
  //为共享缓冲区赋值
  //执行100万次加操作
  // for(let i=0;i<1E6;i++) {
  //   //使用Atomics对象解决资源争用
  //   Atomics.add(view, 0, 1);
  // }
  Atomics.add(view, 0, 1);
  //发送空消息，通知赋值完成
  self.postMessage(null);
}