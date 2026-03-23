// test_worker.js - 修复版
// self.addEventListener('activate', (event) => {
//   console.log("Service Worker 激活");
  
//   event.waitUntil(
//     self.clients.claim().then(() => {
//       return self.clients.matchAll({ 
//         includeUncontrolled: false,
//         type: 'window'
//       });
//     }).then(clients => {
//       // 使用 try-catch 而不是 .catch()
//       clients.forEach(client => {
//         if (!processedClients.has(client.id)) {
//           processedClients.add(client.id);
          
//           try {
//             // postMessage 是同步方法，不返回 Promise
//             client.postMessage({
//               type: "INITIAL_GREETING",
//               message: "Service Worker 已激活",
//               requireReply: false,
//               timestamp: Date.now()
//             });
//           } catch (err) {
//             console.warn('发送初始消息失败:', err);
//           }
//         }
//       });
//     }).catch(error => {  // 这是处理前面 Promise 链的错误
//       console.error('激活过程中出错:', error);
//     })
//   );
// });

// postMessage() 是同步方法，不返回 Promise，所以不能使用 .catch()

// 使用 try-catch 来捕获可能的错误

// 考虑是否真的需要发送激活消息 - 很多时候不需要

// 如果必须发送，确保客户端不会自动回复，避免消息循环

// 最简单的解决方案：不在 activate 事件中发送消息，这样可以避免所有相关问题。

// 存储激活状态
let isActivated = false;

// 安装事件 - 只触发一次
self.addEventListener('install', (event) => {
  console.log('Service Worker 安装');
  // 强制立即激活
  event.waitUntil(self.skipWaiting());
});

// 激活事件 - 只触发一次
self.addEventListener('activate', (event) => {
  // 如果已经激活过，直接返回
  if (isActivated) {
    console.log('Service Worker 已经激活过，跳过');
    return;
  }
  
  console.log('Service Worker 激活（第一次）');
  isActivated = true;
  
  // 正确使用 event.waitUntil
  event.waitUntil(
    // 异步操作序列
    (async () => {
      try {
        // 1. 立即接管所有客户端
        await self.clients.claim();
        console.log('已接管客户端');
        
        // 2. 获取所有客户端
        const clients = await self.clients.matchAll({
          includeUncontrolled: false,
          type: 'window'
        });
        
        console.log(`找到 ${clients.length} 个客户端`);
        
        // 3. 同步发送消息（不需要 await）
        clients.forEach(client => {
          if (client && client.postMessage) {
            try {
              // postMessage 是同步的
              client.postMessage({
                type: 'SERVICE_WORKER_ACTIVATED',
                message: 'Service Worker 已激活',
                timestamp: Date.now()
              });
              console.log('消息发送成功');
            } catch (sendError) {
              console.warn('发送消息失败:', sendError);
              // 发送失败不影响激活过程
            }
          }
        });
        
        console.log('激活过程完成');
        return true; // 表示激活成功
      } catch (error) {
        console.error('激活过程出错:', error);
        // 即使出错，也要让激活完成
        return false;
      }
    })()
  );
});

// 消息事件 - 可多次触发
self.addEventListener('message', (event) => {
  console.log('收到消息:', event.data);
  
  // 防止消息循环的关键：不要无条件回复
  if (event.data.type === 'REQUEST_REPLY') {
    // 只有明确请求时才回复
    if (event.source && event.source.postMessage) {
      try {
        event.source.postMessage({
          type: 'REPLY',
          message: '收到你的请求'
        });
      } catch (error) {
        console.warn('回复消息失败:', error);
      }
    }
  }
  // 其他类型的消息不回复
});