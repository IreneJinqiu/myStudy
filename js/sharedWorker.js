let i=0;
//使用Set保证只跟踪唯一的对象实例
const connectedPorts= new Set();
self.onconnect= (ports) => {
  connectedPorts.add(ports[0]);
  //根据浏览器实现，在SharedWorker中打印日志到控制台不一定在浏览器默认的控制台中显示。 
  console.log(`worker connect: ${++i} times`);
  console.log(`${connectedPorts.size} unique ports connected`);
}