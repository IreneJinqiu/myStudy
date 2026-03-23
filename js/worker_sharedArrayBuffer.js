self.onmessage= ({data}) => { 
  const view = new Int32Array(data);
  console.log(`buffer value before worker modification: ${view[0]}`);
  //为共享缓冲区赋值
  view[0]+= 100;
  //发送空消息，通知赋值完成
  self.postMessage(null);
};