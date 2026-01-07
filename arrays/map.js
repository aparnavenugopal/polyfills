//map

if(!Array.prototype.MyMap){
  Array.prototype.MyMap = function (callback, thisArg) {
    if(this === null){
        throw new TypeError('called on null or undefined');
    }
    if(typeof callback !== 'function'){
        throw new TypeError(callback + 'is not a function');
    }

    const arr = Object(this);
    const len = arr.length >>> 0;

    const result = new Array(len);

    for(let i=0; i<len; i++){
        if(i in arr){
            result[i] = callback.call(thisArg, arr[i], i, arr);
        }
    }

    return result;
  }
}

const arr = [1, 2, 3];

const result = arr.MyMap(function (x) {
  return x * 2;
});

console.log(result); 

const arr1 = [5, 10, 15];

arr1.MyMap((value, index, array) => {
  console.log(value, index, array);
  return value + index;
});

const context = { multiplier: 3 };

const arr2 = [1, 2, 3];

const result2 = arr.MyMap(function (x) {
  return x * this.multiplier;
}, context);

console.log(result2); 

const arr3 = [1, , 3];

const result3 = arr3.MyMap(x => x * 2);

console.log(result3); 

const users = [
  { name: "A", age: 20 },
  { name: "B", age: 25 }
];

const names = users.MyMap(user => user.name);

console.log(names); 

const context1  = { multiplier: 2 };
const context2 = { add: 10 };

const arr4=arr.MyMap(function (x) {
  return x * context1.multiplier + context2.add;
});

console.log(arr4);

//normal polyfill

Array.prototype.Map = function(cb) {
    let result = [];
    for(let i=0; i<this.length;i++){
        result.push(cb(arr[i], i, this));
    }
    return result;
}

const a =[1,2,3];

const x = a.Map((b) => b*2);
console.log(x);