//作用域限制：Worker 中无法访问 DOM 和 window 对象
//内存泄漏：及时调用 worker.terminate()
//本地服务器（必需）
//由于安全限制，不能直接通过 file:// 协议运行
// 或使用 Node.js 的 http-server
// npx http-server

// 监听主线程消息
self.onmessage = function(e) {
    //debugger; // 会在浏览器开发者工具中暂停代码执行，便于调试
    console.log('Worker received:', e.data);
    
    // 模拟耗时计算
    const result = heavyCalculation(e.data);
    
    // 发送结果回主线程
    self.postMessage({
        input: e.data,
        result: result,
        timestamp: Date.now()
    });
};

// 模拟耗时计算函数
function heavyCalculation(data) {
    let sum = 0;
    for (let i = 0; i < 1000000; i++) {
        sum += Math.sqrt(i) * Math.random();
    }
    return `Processed: ${data}, Sum: ${sum.toFixed(2)}`;
}

// 错误处理
self.onerror = function(error) {
    console.error('Worker error:', error);
};