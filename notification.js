//在服务工作者线程内部使用全局registration属性触发通知。
self.registration.showNotification("Hello world!", {
  body: "This is a notification from your service worker!",
  icon: "/images/notification-icon.png"
});

//通过ServiceWorkerRegistration对象创建的通知会向服务工作者线程发送notificationclick和notificationclose事件。
self.addEventListener('notificationclick', (event) => {
  //点击通知时，将打开一个窗口，并聚焦到该窗口。
  event.notification.close();
  event.waitUntil(
    clients.openWindow(event.notification.data.url)
  );
});
self.addEventListener('notificationclose', (event) => {
  //通知关闭时，将打开一个窗口，并聚焦到该窗口。
  event.waitUntil(
    clients.openWindow(event.notification.data.url)
  );
});

// notificationclose 事件在大多数浏览器中（尤其是 Chrome）并不支持 clients.openWindow()。
// 更重要的是：用户主动关闭通知时，通常表示“不感兴趣”或“稍后再看”，此时自动打开网页会被视为侵扰行为，甚至可能被浏览器阻止。
// 实际上，Chrome 已明确禁止在 notificationclose 中调用 openWindow（会抛出异常或静默失败）。
// 📌 根据 MDN 和 Chromium 文档，notificationclose 仅用于清理资源（如记录日志、清除状态），不能用于打开页面。

// 安全与用户体验提示
// 浏览器对 openWindow() 有严格限制：只能在用户触发的上下文中调用（如 notificationclick 被视为用户交互，但 notificationclose 不是）。
// 如果 event.notification.data.url 不是你的站点域名下的 URL，openWindow 也会被阻止（出于安全策略）。
// 建议始终检查 data.url 是否存在且合法，避免运行时错误。

//正确做法建议 只在 notificationclick 中打开页面

self.addEventListener('notificationclick', (event) => {
  const url = event.notification.data?.url || '/';
  
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window' }).then((clientList) => {
      // 检查是否已有该 URL 的窗口打开
      for (const client of clientList) {
        if (client.url === url && 'focus' in client) {
          return client.focus();
        }
      }
      // 否则新建窗口
      return clients.openWindow(url);
    })
  );
});

// 可选：监听 notificationclose 仅用于日志或分析（不打开窗口）
self.addEventListener('notificationclose', (event) => {
  // 例如：发送分析事件（通过 fetch）
  // 注意：不能使用 clients.openWindow()
  console.log('Notification closed:', event.notification.tag);
});

//对于发送给服务工作者线程的推送消息，必须通过服务工作者线程的PushManager来订阅。
//服务工作者线程也可以使用全局的registration属性自己订阅推送消息。
//推荐模式：在主线程中订阅推送（用户交互触发），在 Service Worker 中处理推送事件
self.registration.pushManager.subscribe({
  userVisibleOnly: true,
  // VAPID 公钥
  applicationServerKey: 'YOUR_VAPID_PUBLIC_KEY'
}).then((subscription) => {
  // 发送订阅信息给服务器
  fetch('/subscribe', {
    method: 'POST',
    body: JSON.stringify(subscription),
    headers: {
      'Content-Type': 'application/json'
    }
  })
})

//订阅之后，服务工作者线程会在每次服务器推送消息时收到push事件。这时候它就可以这样来处理。
self.addEventListener('push', (event) => {
  const data = event.data.json();
  // 显示通知
  self.registration.showNotification(data.title, {
    body: data.body,
    icon: data.icon,
    tag: data.tag
  });
});

//可以把 showNotification() 返回的期约传给 waitUntil()，这样就会让服务工作者线程一直活动到通知的期约解决。
self.addEventListener('push', (event) => {
  const data = event.data.json();
  //保持服务工作者线程活跃直到通知显示完成
  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: data.icon,
      tag: data.tag
    })
  );
});

//如果用户点击通知
self.addEventListener('notificationclick', (event) => {
  // 获取推送消息的 URL
  const url = event.notification.data.url;
  // 关闭通知
  event.notification.close();
  // 打开 URL
  event.waitUntil(
    clients.openWindow(url)
  );
});