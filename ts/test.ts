const hello=(name:string)=>{
  return `Hello, ${name}!`;
}

hello("World");

let x: number = 42;
let y: string = "TypeScript";
let z: boolean = true;

//不能将undefined赋值给其他类型
//let a: number = undefined;
//any类型可以赋值给任何类型
let b: any = "I can be anything";
let c: number = b;

//数组
let arr: number[] = [1, 2, 3];
let strArr: Array<string> = ["a", "b", "c"];

//元组
//元组类型允许表示一个已知元素数量和类型的数组，各元素的类型不必相同
let tuple: [string, number]= ["hello", 10];

//interface 接口
//接口可以用来定义对象的结构
interface Person {
  name: string;
  age: number;
  greet(): string;
}

let person: Person = {
  name: "Alice",
  age: 30,
  greet() {
    return `Hi, I'm ${this.name} and I'm ${this.age} years old.`;
  }
};

//函数
function add(a: number, b: number): number {
  return a + b;
}
//可选参数后面不能再加确定的参数
function add2(a: number, b: number, c?: number): number {
  if(typeof c==='number'){
    return a + b + c;
  }else{
    return a + b;
  }
}

//TS中冒号后面都是在定义类型
//TS中使用=>声明函数类型返回值，不是JavaScript中的箭头函数
let add3 : (a: number, b: number, c?: number) => number = add2;

//使用interface定义函数类型
interface sum {
  //使用冒号定义函数类型
  (a: number, b: number, c?: number): number;
}

let add4: sum = add2;

//类型推论：TS会根据赋值给变量的值来推导出变量的类型
//any类型，一个值可以是字符串，也可以是数字，甚至是布尔值，但使用any类型会失去类型检查的好处
//联合类型：可以使用联合类型来表示一个值可以是多种类型之一
let mixed: string | number;
mixed = "hello";
mixed = 42;

//类型别名：使用type关键字为一个类型创建一个新的名字
type StringOrNumber = string | number;

let anotherMixed: StringOrNumber;
anotherMixed = "world";
anotherMixed = 100;
//联合类型访问属性或方法时，只能访问所有类型共有的属性或方法，不能访问类型不共有的属性或方法

//类型断言：有时候你会遇到这样的情况，你会比TypeScript更了解某个值的类型，这时你可以使用类型断言来告诉编译器这个值的实际类型
function getLength(input:string|number) {
  const str = input as string;
  if(str.length){return str.length;}else{
    const num = input as number;
    return num.toString().length;
  }
}

//TS 的特性
//type guard 类型保护：使用typeof关键字来判断一个值是否属于某种类型
//遇到联合类型时，可以使用类型保护来缩小类型范围，从而安全地访问特定类型的属性或方法
function getLength2(input: string | number) {
  if (typeof input === "string") {
    return input.length;
  } else {
    return input.toString().length;
  }
}

//枚举：枚举是一种数据结构，它将一组数值赋予名字，从而更方便使用
//自动赋值从0开始递增
enum Direction {
  Up,
  Down,
  Left,
  Right
}

//使用枚举
let direction: Direction = Direction.Up;
console.log(direction); // 输出 0
//可以反向引用，类似双向映射
console.log(Direction[0]); // 输出 "Up"

//手动赋值枚举成员
enum Direction2 {
  Up=10,
  Down,
  Left,
  Right
}
console.log(Direction2.Up); // 输出 10
console.log(Direction2.Down); // 输出 11

enum Direction3 {
  Up="Up",
  Down="Down",
  Left="Left",
  Right="Right"
}

//使用常量枚举：常量枚举与普通枚举类似，但编译后常量枚举的成员值会被内联，从而减少运行时的开销
//枚举的值有两种类型：常量枚举和计算成员
//常量枚举不能包含计算成员
const enum Direction4 {
  Up="Up",
  Down="Down",
  Left="Left",
  Right="Right"
}
const value="UP";
// if(value===Direction4.Up){
//   console.log("Going up!");
// }

//泛型：泛型是函数或接口的类型参数，允许使用类型变量来定义类型，从而实现代码复用和类型安全。
//泛型可以在定义函数、接口或类时，不预先指定类型，在使用的时候再指定具体的类型
//定义一个泛型函数
//T是类型变量，可以用任何合法的标识符代替，相当于占位符
//在函数名后使用<T>来定义泛型
function identity<T>(arg: T): T {
  return arg;
}
//使用泛型函数
let output1 = identity<string>("myString");
let output2 = identity<number>(100);

//tuple类型：tuple类型是一种特殊的数组类型，它允许定义一个固定长度的数组，并指定每个元素的类型
let tuple2: [string, number, boolean] = ["hello", 42, true];
//把定义好的tuple类型传递给泛型函数
function swap<T,U>(tuple: [T, U]): [U, T] {
  return [tuple[1], tuple[0]];
}
const rel1=swap<string,number>(["hello",42]); // rel1的类型是[number, string]
const rel2=swap<boolean,string>([true,"world"]); // rel2的类型是[string, boolean]

//函数参数为数组的泛型函数
function loggingIdentity<T>(arg: T[]): T[] {
  console.log(arg.length); // 现在可以安全地使用length属性
  return arg;
}

//使用泛型函数
//这里泛型函数的参数T被指定为number和string，因此arg的类型为number[]和string[]
loggingIdentity<number>([1, 2, 3]);
loggingIdentity<string>(["a", "b", "c"]);

//约束泛型 关键字extends
//有时候我们希望对泛型进行一些约束，以确保传入的类型具有某些属性或方法
//下面的例子中，我们定义了一个接口Lengthwise，它包含一个length属性，然后使用extends关键字来约束泛型T必须实现Lengthwise接口
interface Lengthwise {
  length: number;
}
//泛型函数 在参数上使用约束，确保arg有length属性
function loggingIdentity2<T extends Lengthwise>(arg: T): T {
  console.log(arg.length);
  return arg;
}

//类上使用泛型接口
class Queue<T>{
  //private data = [];//this.data 被声明为 []（空数组），TypeScript 推断它为 never[] 类型，所以不能向其中添加任何元素。
  //将 private data = []; 修改为 private data: T[] = [];，明确指定数组类型为 T[]
  private data: T[] = [];//表示data是T类型的数组
  push(item:T) {
    return this.data.push(item);
  }
  pop():T|undefined {
    return this.data.shift();
  }
}
const queue = new Queue<number>(); 
queue.push(1);
// queue.push("two"); // 报错，类型不匹配
// 因为队列可能为空，使用pop方法时，返回值类型为number或undefined
// queue.pop()为什么可能未定义？因为队列可能为空
console.log(queue.pop()?.toFixed()); // 输出 1

//结合interface使用泛型
interface Pair<K, V> {
  key: K;
  value: V;
}
let pair: Pair<string, number> = { key: "age", value: 30 };
let pair2: Pair<number, string> = { key: 1, value: "one" };

//定义数组
let numberArray: number[] = [1, 2, 3, 4, 5];
let stringArray: Array<string> = ["a", "b", "c", "d", "e"];

//类型别名
let sum: (a: number, b: number) => number;
sum = function (x: number, y: number): number {
  return x + y;
};
console.log(sum(10, 20)); // 输出 30
type Sum = (a: number, b: number) => number;
let sum2: Sum;
sum2 = function (x: number, y: number): number {
  return x + y;
};
console.log(sum2(15, 25)); // 输出 40

//字面量
const str2:"hello" = "hello";// str2的类型是字面量类型 "hello"，只能赋值为 "hello"
console.log(str2); // 输出 "hello"
const num2: 10 = 10; // num2的类型是字面量类型 10，只能赋值为 10
console.log(num2); // 输出 10
//使用联合类型定义多个字面量类型
//或 | 运算符表示联合类型
type DirectionLiteral = "Up" | "Down" | "Left" | "Right";
let move: DirectionLiteral = "Up"; // 正确
//move = "Forward"; // 错误，"Forward" 不是 DirectionLiteral 类型的一部分

//交叉类型 使用符号 &
interface iName {
  name: string;
}
type iPerson = iName & { age: number };
let person2: iPerson = {
  name: "Bob",
  age: 25
};