//让服务工作者线程能够决定如何处理fetch事件的方法是event.respondWith()。该方法接收期约，该期约会解决为一个Response对象。该Response对象实际上来自哪里完全由服务工作者线程决定。可以来自网络、缓存、动态创建。

//从网络返回
self.onfetch=(fetchEvent)=>{
  //respondWith()方法告诉浏览器我们将会提供一个自定义的响应，如果不调用这个方法，浏览器会继续使用默认的网络请求处理方式。
  fetchEvent.respondWith(
    fetch(fetchEvent.request)
  );
}

//从缓存返回
self.onfetch=(fetchEvent)=>{
  fetchEvent.respondWith(
    caches.match(fetchEvent.request)
  );
}

//从网络返回，缓存作后备
self.onfetch=(fetchEvent)=>{
  fetchEvent.respondWith(
    fetch(fetchEvent.request)
      .catch(()=>caches.match(fetchEvent.request))
  );
}

//从缓存返回，网络作后备
self.onfetch=(fetchEvent)=>{
  fetchEvent.respondWith(
    caches.match(fetchEvent.request)
      .catch(()=>fetch(fetchEvent.request))
  );
}

//这个策略优先考虑响应速度，但仍会在没有缓存的情况下发送网络请求。
//注意：如果缓存和网络都无法提供响应（例如，用户离线且请求的资源未缓存），则会返回一个失败的响应。
//在实际应用中，可能需要添加更多的错误处理逻辑，以确保在所有情况下都能提供适当的响应。
self.onfetch=(fetchEvent)=>{
  fetchEvent.respondWith(
    caches.match(fetchEvent.request)
      .then((response) => {
        return response || fetch(fetchEvent.request);
      })
  )
}

//应用程序需要考虑缓存和网络都不可用的情况。
//服务工作者线程可以在安装时缓存后备资源，然后在缓存和网络都失败时返回它们。
self.onfetch=(fetchEvent)=>{
  fetchEvent.respondWith(
    //开始执行“从缓存返回，网络作后备”策略
    //尝试从缓存中匹配请求
    caches.match(fetchEvent.request)
      .then((response) => {
        return response || fetch(fetchEvent.request);
      }).catch(() => {
        //这里的catch()子句可以扩展为支持不同类型的后备，如点位图、哑数据等。
        //点位图可以是一个小的透明图像，用于占位符显示。
        //哑数据可以是一个简单的JSON对象，表示没有数据可用。
        //在缓存和网络都失败时，返回后备页面
        return caches.match('/offline.html');
      })
  )
}
