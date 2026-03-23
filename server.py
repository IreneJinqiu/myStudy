#!/usr/bin/env python3
"""
SharedArrayBuffer 专用服务器
确保设置正确的响应头
"""

import http.server
import socketserver
import os
import sys

def main(port=8000):
    """启动带正确头部的服务器"""
    
    class SABHandler(http.server.SimpleHTTPRequestHandler):
        """SharedArrayBuffer 专用处理器"""
        
        def end_headers(self):
            # 必须的三个头部
            self.send_header('Cross-Origin-Opener-Policy', 'same-origin')
            self.send_header('Cross-Origin-Embedder-Policy', 'require-corp')
            self.send_header('Access-Control-Allow-Origin', '*')
            super().end_headers()
        
        def log_message(self, format, *args):
            # 简化日志，只显示重要请求
            path = self.path
            if path.endswith('.html') or path == '/' or 'worker' in path:
                print(f'📦 {path}')
    
    # 确保在当前目录
    script_dir = os.path.dirname(os.path.abspath(__file__))
    os.chdir(script_dir)
    
    print('\n' + '='*60)
    print('🎯 SHAREDARRAYBUFFER 开发服务器')
    print('='*60)
    print(f'📡 服务器地址: http://localhost:{port}')
    print(f'📁 服务目录: {os.getcwd()}')
    print('\n🔧 已配置的响应头:')
    print('   ✓ Cross-Origin-Opener-Policy: same-origin')
    print('   ✓ Cross-Origin-Embedder-Policy: require-corp')
    print('   ✓ Access-Control-Allow-Origin: *')
    
    # 列出HTML文件
    html_files = [f for f in os.listdir('.') if f.lower().endswith('.html')]
    if html_files:
        print('\n📄 可访问的页面:')
        for html in sorted(html_files):
            print(f'   → http://localhost:{port}/{html}')
    
    print('\n💡 使用说明:')
    print('   1. 访问上面的任一链接')
    print('   2. 按 F12 查看 Network → Headers 确认头部')
    print('   3. SharedArrayBuffer 现在应该可用了')
    print('   4. 按 Ctrl+C 停止服务器')
    print('='*60 + '\n')
    
    try:
        with socketserver.TCPServer(("", port), SABHandler) as httpd:
            httpd.serve_forever()
    except OSError as e:
        if 'Address already in use' in str(e):
            print(f'❌ 端口 {port} 已被占用！')
            print(f'   请使用其他端口: python3 server.py 8080')
            return 1
        raise
    except KeyboardInterrupt:
        print('\n👋 服务器已停止')
        return 0

if __name__ == '__main__':
    # 使用命令行参数指定端口，或默认8000
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
    sys.exit(main(port))
