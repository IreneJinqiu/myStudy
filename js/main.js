//创建专用工作者线程
//根据应用程序的结构，使用绝对路径经常是多余的，因为main.js与worker.js通常在同一目录下。
//const worker = new Worker(location.href+'worker.js');
//使用相对路径，要求worker.js与main.js在同一目录下
//文件在后台加载，工作者线程完全独立于主线程main.js
//main.js必须以Worker对象为代理实现与工作者线程的通信

// 创建 Worker
const worker = new Worker('worker.js');

// 发送消息到 Worker
worker.postMessage('测试数据');
worker.postMessage({ type: 'calculate', value: 42 });

// 接收 Worker 的响应
worker.onmessage = function(e) {
    console.log('Main received:', e.data);
    document.getElementById('result').innerHTML = 
        `结果: ${JSON.stringify(e.data)}`;
};

// 错误处理
worker.onerror = function(error) {
    console.error('Worker error in main:', error);
    document.getElementById('error').innerHTML = 
        `错误: ${error.message}`;
};

// 终止 Worker（测试后清理）
setTimeout(() => {
    worker.terminate();
    console.log('Worker terminated');
}, 5000);