self.onmessage=({data})=>{
  console.log(`worker buffer size: ${data.foo.bar.byteLength}`);
}