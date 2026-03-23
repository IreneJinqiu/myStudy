self.onmessage=({data})=>{
  console.log(`worker buffer size: ${data.byteLength}`);
}