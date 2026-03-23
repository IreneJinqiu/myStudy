// ts声明文件
// 文件路径中的.d.ts表示这是一个类型声明文件 
// d 表示 declare 声明
//类型声明，没有任何实际的代码输出，只用于类型检查和代码补全
//比如：interface、Function、class等
//axios.d.ts
//使用第三方库的类型声明文件，可以让TypeScript识别该库的类型信息，从而在编译时进行类型检查，提升代码的可靠性和可维护性
//安装第三方库的类型声明文件，一般使用npm安装@types/xxx包
//例如：npm install --save-dev @types/axios
//然后在代码中直接使用axios库，TypeScript会自动识别类型声明文件，并正确处理axios库的调用