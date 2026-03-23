var hello = function (name) {
    return "Hello, ".concat(name, "!");
};
hello("World");
var x = 42;
var y = "TypeScript";
var z = true;
//不能将undefined赋值给其他类型
//let a: number = undefined;
//any类型可以赋值给任何类型
var b = "I can be anything";
var c = b;
//数组
var arr = [1, 2, 3];
var strArr = ["a", "b", "c"];
//元组
//元组类型允许表示一个已知元素数量和类型的数组，各元素的类型不必相同
var tuple = ["hello", 10];
var person = {
    name: "Alice",
    age: 30,
    greet: function () {
        return "Hi, I'm ".concat(this.name, " and I'm ").concat(this.age, " years old.");
    }
};
//函数
function add(a, b) {
    return a + b;
}
//可选参数后面不能再加确定的参数
function add2(a, b, c) {
    if (typeof c === 'number') {
        return a + b + c;
    }
    else {
        return a + b;
    }
}
//TS中冒号后面都是在定义类型
//TS中使用=>声明函数类型返回值，不是JavaScript中的箭头函数
var add3 = add2;
var add4 = add2;
//类型推论：TS会根据赋值给变量的值来推导出变量的类型
//any类型，一个值可以是字符串，也可以是数字，甚至是布尔值，但使用any类型会失去类型检查的好处
//联合类型：可以使用联合类型来表示一个值可以是多种类型之一
var mixed;
mixed = "hello";
mixed = 42;
var anotherMixed;
anotherMixed = "world";
anotherMixed = 100;
//联合类型访问属性或方法时，只能访问所有类型共有的属性或方法，不能访问类型不共有的属性或方法
//类型断言：有时候你会遇到这样的情况，你会比TypeScript更了解某个值的类型，这时你可以使用类型断言来告诉编译器这个值的实际类型
function getLength(input) {
    var str = input;
    if (str.length) {
        return str.length;
    }
    else {
        var num = input;
        return num.toString().length;
    }
}
//TS 的特性
//type guard 类型保护：使用typeof关键字来判断一个值是否属于某种类型
//遇到联合类型时，可以使用类型保护来缩小类型范围，从而安全地访问特定类型的属性或方法
function getLength2(input) {
    if (typeof input === "string") {
        return input.length;
    }
    else {
        return input.toString().length;
    }
}
//枚举：枚举是一种数据结构，它将一组数值赋予名字，从而更方便使用
//自动赋值从0开始递增
var Direction;
(function (Direction) {
    Direction[Direction["Up"] = 0] = "Up";
    Direction[Direction["Down"] = 1] = "Down";
    Direction[Direction["Left"] = 2] = "Left";
    Direction[Direction["Right"] = 3] = "Right";
})(Direction || (Direction = {}));
//使用枚举
var direction = Direction.Up;
console.log(direction); // 输出 0
//可以反向引用，类似双向映射
console.log(Direction[0]); // 输出 "Up"
//手动赋值枚举成员
var Direction2;
(function (Direction2) {
    Direction2[Direction2["Up"] = 10] = "Up";
    Direction2[Direction2["Down"] = 11] = "Down";
    Direction2[Direction2["Left"] = 12] = "Left";
    Direction2[Direction2["Right"] = 13] = "Right";
})(Direction2 || (Direction2 = {}));
console.log(Direction2.Up); // 输出 10
console.log(Direction2.Down); // 输出 11
var Direction3;
(function (Direction3) {
    Direction3["Up"] = "Up";
    Direction3["Down"] = "Down";
    Direction3["Left"] = "Left";
    Direction3["Right"] = "Right";
})(Direction3 || (Direction3 = {}));
var value = "UP";
if (value === "Up" /* Direction4.Up */) {
    console.log("Going up!");
}
//泛型：泛型是函数或接口的类型参数，允许使用类型变量来定义类型，从而实现代码复用和类型安全。
//泛型可以在定义函数、接口或类时，不预先指定类型，在使用的时候再指定具体的类型
//定义一个泛型函数
//T是类型变量，可以用任何合法的标识符代替，相当于占位符
//在函数名后使用<T>来定义泛型
function identity(arg) {
    return arg;
}
//使用泛型函数
var output1 = identity("myString");
var output2 = identity(100);
//tuple类型：tuple类型是一种特殊的数组类型，它允许定义一个固定长度的数组，并指定每个元素的类型
var tuple2 = ["hello", 42, true];
//把定义好的tuple类型传递给泛型函数
function swap(tuple) {
    return [tuple[1], tuple[0]];
}
var rel1 = swap(["hello", 42]); // rel1的类型是[number, string]
var rel2 = swap([true, "world"]); // rel2的类型是[string, boolean]
//函数参数为数组的泛型函数
function loggingIdentity(arg) {
    console.log(arg.length); // 现在可以安全地使用length属性
    return arg;
}
//使用泛型函数
//这里泛型函数的参数T被指定为number和string，因此arg的类型为number[]和string[]
loggingIdentity([1, 2, 3]);
loggingIdentity(["a", "b", "c"]);
//泛型函数 在参数上使用约束，确保arg有length属性
function loggingIdentity2(arg) {
    console.log(arg.length);
    return arg;
}
//类上使用泛型接口
var Queue = /** @class */ (function () {
    function Queue() {
        this.data = [];
    }
    Queue.prototype.push = function (item) {
        return this.data.push(item);
    };
    Queue.prototype.pop = function () {
        return this.data.shift();
    };
    return Queue;
}());
var queue = new Queue();
queue.push(1);
console.log(queue.pop().toFixed()); // 输出 1
