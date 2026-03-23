//main.js
// const channel2 = new MessageChannel();
// const workerA = new Worker("./js/worker_messageChannel2.js");
// const workerB = new Worker("./js/worker_messageChannel2.js");
// workerA.postMessage("workerA", [channel2.port1]);
// workerB.postMessage("workerB", [channel2.port2]);
// workerA.onmessage = function (e) {
//   console.log(e.data);
// };
// workerB.onmessage = function (e) {
//   console.log(e.data);
// };
// workerA.postMessage(["page"]);
// workerB.postMessage(["page"]);

//worker_messageChannel2.js
let messagePort=null;
let contextIdentifier=null
function addContextAndSend(data,destination) {
  //添加标识符以标识当前工作者线程
  data.push(contextIdentifier);
  //把数据发送到下一个目标
  destination.postMessage(data);
}
self.onmessage=({data,ports})=>{
  //如果消息存在端口，则初始化工作者线程
  if(ports.length) {
    //记录标识符
    contextIdentifier=data;
    //获取messagePort，接收到的端口
    messagePort=ports[0];
    //设置消息处理程序
    messagePort.onmessage=({data})=>{
      //把数据发送到下一个目标
      addContextAndSend(data,self);
    };
    
  } else {
    //把数据发送到下一个目标
    addContextAndSend(data,messagePort);
  }
}