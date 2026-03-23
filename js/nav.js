//原生JavaScript DOM 实现面包屑导航
function setNav(navObj) {
  if(navObj){
    let dom=document;
    dom.addEventListener("DOMContentLoaded", function () {
      //querySelector 选择文档中第一个匹配指定 CSS 选择器的元素
      var navBox = dom.querySelector("div.navBox");
      if (navBox) {
        let navDom = "";
        //对象解构
        let  {title, chapter, section, part} = navObj;
        //这是不正确的用法！
        //switch 表达式会与 case 后面的表达式进行严格相等比较 (===)，而不是布尔条件判断。
        // switch (navObj) {
        //   case title && chapter && section && part:
        //     navDom = `
        //             <nav>
        //               <h1>${title}</h1>
        //               <h2>${chapter}</h2>
        //               <h3>${section}</h3>
        //               <h4>${part}</h4>
        //             </nav>`;
        //   break;
        //   case title && chapter && section:
        //     navDom = `
        //             <nav>
        //               <h1>${title}</h1>
        //               <h2>${chapter}</h2>
        //               <h3>${section}</h3>
        //             </nav>`;
        //   break;
        //   case title && chapter:
        //       navDom = `
        //             <nav>
        //               <h1>${title}</h1>
        //               <h2>${chapter}</h2>
        //             </nav>`;
        //             break;
        //   case title:
        //       navDom = `
        //             <nav>
        //               <h1>${title}</h1>
        //             </nav>`;
        //   break;
        //   default:navDom="";
        //   break;
        // }

        if (title && chapter && section && part) {
          navDom = `<nav><h1>${title}</h1><h2>${chapter}</h2><h3>${section}</h3><h4>${part}</h4></nav>`;
        } 
        else if (title && chapter && section) {
          navDom = `<nav><h1>${title}</h1><h2>${chapter}</h2><h3>${section}</h3></nav>`;
        } 
        else if (title && chapter) {
          navDom = `<nav><h1>${title}</h1><h2>${chapter}</h2></nav>`;
        } 
        else if (title) {
          navDom = `<nav><h1>${title}</h1></nav>`;
        } 
        else {
          navDom = "";
        }
        //innerHTML 是 JavaScript 中用于获取或设置指定元素的 HTML 内容的一个属性。通过 innerHTML，你可以动态地插入、修改或删除 HTML 元素的内容。
        //navBox.innerHTML(navDom);//Uncaught TypeError: navBox.innerHTML is not a function
        navBox.innerHTML = navDom; // 注意：是赋值操作，不是调用函数
      } else {
        console.error("未找到类名为 navBox 的元素");
      }
    });
  }else{
    console.error("该页面未设置导航");
  } 
}
