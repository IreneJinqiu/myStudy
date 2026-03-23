//main.js
//同源脚本能够通过BroadcastChannel相互之间发送和接收消息。
// const channel = new BroadcastChannel("worker-channel");
// const worker = new Worker("./js/worker_broadcastChannel.js");
// channel.onmessage = function (e) {
//   console.log(`heard ${e.data} on page`);
// };
// setTimeout(() => {
//   channel.postMessage("foo");
// }, 1000);

//worker_broadcastChannel.js
const channel = new BroadcastChannel('worker-channel');
channel.onmessage =(e)=>{
  console.log(`heard ${e.data} in worker`);
  channel.postMessage("bar");
};