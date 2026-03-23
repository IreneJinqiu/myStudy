self.onmessage = ({data,source}) => {
  console.log("Worker 收到消息:", data); 
  if (source && source.postMessage) {
    source.postMessage(`Worker 回复: 已收到 "${data}"`);
  } else {
    console.warn("源对象不存在或没有 postMessage 方法");
  }
};

// 安装事件 - 立即跳过等待阶段
self.addEventListener('install', (event) => {
  console.log('Service Worker 正在安装...');
  event.waitUntil(self.skipWaiting()); // 立即激活
});

// 激活事件 - 避免在激活时立即向客户端发送消息，防止循环
//控制台为什么出现消息刷屏，程序是否进入了死循环？
//在 Service Worker 中发送消息给客户端，客户端又可能触发新的请求，从而再次激活 Service Worker
self.onactivate=()=>{
  //获取所有已打开的窗口
  //includeUncontrolled 表示包括那些没有被该 service worker 控制的窗口
  self.clients.matchAll({includeUncontrolled:true}).then((clients)=>{
    console.log(clients);
    //TypeError: Cannot read properties of undefined (reading 'postMessage')
    //在 Service Worker 中，clients[0] 可能是 undefined。这通常是因为 clients.matchAll() 返回的客户端数组可能为空，或者第一个客户端对象没有 postMessage 方法。
    //clients[0].postMessage("test worker");
    if (clients && clients.length > 0) {
      // 遍历所有客户端，找到可以发送消息的客户端
      for (let i = 0; i < clients.length; i++) {
        const client = clients[i];
        if (client && client.postMessage) {
          client.postMessage("test worker 率先发送消息");
          break; // 发送成功后退出循环
        }
      }
    } else {
      console.warn("没有找到任何客户端");
    }
  });
};


//为什么会没有找到任何客户端？

// 在 Service Worker 中没有找到任何客户端的原因通常有以下几种：

// Service Worker 注册时还没有任何客户端页面：当 Service Worker 刚注册时，可能还没有任何页面（客户端）与之关联。

// Service Worker 的作用域不正确：如果 Service Worker 的作用域不包含当前页面，那么它无法控制该页面。

// Service Worker 还没有完全激活：onactivate 事件在 Service Worker 激活时触发，但此时可能还没有任何客户端连接。

// 页面直接打开而非通过服务器访问：Service Worker 需要在 HTTPS 或 localhost 环境下才能工作。