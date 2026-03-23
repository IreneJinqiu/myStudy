// serviceWorker.js
// 当前缓存的版本
const CACHE_NAME = 'my-site-cache-v2';
const OLD_CACHE_NAME = 'my-site-cache-v1';

// 需要缓存的资源列表
const urlsToCache = [
  '/test.js'
  // 添加其他你确定存在的资源文件
  // 使用相对路径时：确保 Service Worker 在正确的目录中
];

// 安装事件 - 缓存资源
self.addEventListener('install', (event) => {
  console.log('Service Worker: 正在安装...');
  
  // 等待缓存完成
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Service Worker: 缓存文件中...');
        //TypeError: Failed to execute 'addAll' on 'Cache': Request failed
        //资源路径问题
        //尝试使用完整路径或检查文件是否存在
        return cache.addAll(urlsToCache);
      })
      .then(() => {
        console.log('Service Worker: 安装完成');
        // 跳过等待阶段，立即激活新版本
        return self.skipWaiting();
      })
  );
});

// 激活事件 - 清理旧缓存
self.addEventListener('activate', (event) => {
  console.log('Service Worker: 正在激活...');
  
  event.waitUntil(
    // 清理旧缓存
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          // 删除所有不是当前版本的缓存
          if (cacheName !== CACHE_NAME) {
            console.log(`Service Worker: 删除旧缓存 ${cacheName}`);
            return caches.delete(cacheName);
          }
        })
      );
    })
    .then(() => {
      // 立即接管所有客户端
      console.log('Service Worker: 激活完成，正在接管客户端');
      return self.clients.claim();
    })
    .then(() => {
      // 数据库迁移示例 - 不使用 localStorage
      return migrateDatabaseIfNeeded();
    })
  );
});

// 数据库迁移示例 - 使用 IndexedDB 替代 localStorage
async function migrateDatabaseIfNeeded() {
  // 检查是否需要数据库迁移
  const versionKey = 'db-version';
  const currentVersion = 2;
  //Uncaught (in promise) ReferenceError: localStorage is not defined
  //Service Worker 环境中不支持的 API 包括：
  // localStorage
  // sessionStorage
  // document
  // window
  // navigator 的某些属性
  // 在 Service Worker 中，你可以使用：

  // caches API
  // indexedDB
  // fetch API
  // self 对象
  // clients 对象
  // 这些修改应该能解决 localStorage is not defined 错误。
  const storedVersion = localStorage.getItem(versionKey);
  
  if (!storedVersion || parseInt(storedVersion) < currentVersion) {
    console.log(`Service Worker: 迁移数据库从版本 ${storedVersion || '无'} 到 ${currentVersion}`);
    
    try {
      // 执行数据库迁移逻辑
      await performDatabaseMigration(parseInt(storedVersion) || 1, currentVersion);
      
      // 更新版本号
      localStorage.setItem(versionKey, currentVersion.toString());
      console.log('Service Worker: 数据库迁移完成');
    } catch (error) {
      console.error('Service Worker: 数据库迁移失败:', error);
    }
  } else {
    console.log('Service Worker: 数据库已是最新版本');
  }
}

// 模拟数据库迁移
async function performDatabaseMigration(oldVersion, newVersion) {
  // 根据版本进行不同的迁移操作
  if (oldVersion === 1 && newVersion === 2) {
    // 从 v1 迁移到 v2 的逻辑
    // 例如：重命名 IndexedDB 表、更新数据结构等
    console.log('执行 v1 -> v2 数据库迁移');
    
    // 示例：清理旧的 localStorage 数据
    ['old-data-1', 'old-data-2'].forEach(key => {
      localStorage.removeItem(key);
    });
  }
}

// 添加 fetch 事件处理
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // 如果缓存中有，返回缓存
        if (response) {
          return response;
        }
        
        // 否则从网络获取
        return fetch(event.request)
          .then((response) => {
            // 检查是否是有效响应
            if (!response || response.status !== 200 || response.type !== 'basic') {
              return response;
            }
            
            // 克隆响应以进行缓存
            const responseToCache = response.clone();
            
            caches.open(CACHE_NAME)
              .then((cache) => {
                cache.put(event.request, responseToCache);
              });
            
            return response;
          });
      })
  );
});