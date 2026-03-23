const CACHE_KEY = "v2";
const urlsToCache = [
  '/test.js'
];

// 安装事件 - 创建新缓存
self.addEventListener('install', (event) => {
  console.log('Service Worker: 正在安装 v2...');
  
  // 在安装阶段缓存资源，强制等待直到缓存完成
  event.waitUntil(
    // 打开/创建新缓存
    caches.open(CACHE_KEY)
      .then((cache) => {
        console.log('Service Worker: 缓存新资源');
        return cache.addAll(urlsToCache);
      })
      .then(() => {
        // 跳过等待阶段，立即激活，以便新版本生效。
        // 这样会触发 activate 事件。
        // 注意：激活事件中负责清理旧缓存
        console.log('Service Worker: 安装完成，准备激活');
        return self.skipWaiting();
      })
  );
});

// 激活事件 - 清理旧缓存（正确的位置！）
self.addEventListener('activate', (event) => {
  console.log('Service Worker: 正在激活 v2...');
  
  // 在激活阶段清理旧缓存
  event.waitUntil(
    caches.keys()
      .then((keys) => {
        // 过滤出所有不是当前版本的缓存键
        const oldKeys = keys.filter((key) => key !== CACHE_KEY);
        console.log(`找到 ${oldKeys.length} 个旧缓存需要清理:`, oldKeys);
        
        // 删除所有旧缓存
        return Promise.all(
          oldKeys.map((oldKey) => {
            console.log(`正在删除旧缓存: ${oldKey}`);
            return caches.delete(oldKey);
          })
        );
      })
      .then(() => {
        console.log('Service Worker: 所有旧缓存已清理');
        // 立即接管所有客户端,这样会在每个客户端上触发 controllerchange 事件
        // 这样新版本的 Service Worker 会立即生效
        return self.clients.claim();
      })
  );
});