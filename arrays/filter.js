if(!Array.prototype.MyFilter){
    Array.prototype.MyFilter = function (cb, thisArg){
        if(this == null){
            throw new TypeError('filter called on null or undefined');
        }

        if(typeof cb !== 'function'){
            throw new TypeError(cb + 'callback is not a function');
        }

        const arr = Object(this);
        const len = arr.length >>> 0;

        const result = [];

        for(let i=0; i< len; i++){
            if(i in arr){
            if(cb.call(thisArg, arr[i], i, arr)){
                result.push(arr[i]);
            }
        }
    }
    return result;
    }
}

//simple version

Array.prototype.Filter = function (cb){
    const result = [];
    for(let i=0; i< this.length; i++){
        if(cb(this[i], i, this)){
            result.push(this[i]);
        }
    }
    return result;
}

const nums = [1,2,3,4,5];
console.log(nums.MyFilter(n => n >3));

console.log([0,1,2,'','hi'].MyFilter(x => x));

console.log(['a', 'b', 'c', 'd'].MyFilter((_, i) => i% 2 === 0));

console.log([1,,3].MyFilter(x => true));

const context = { min: 10}

console.log([5, 10, 15, 20].MyFilter(function(x){
    return x> this.min;
},context));

const arrayLike={
    0: 'apple',
    1: 'banana',
    2: 'cherry',
    length:3
}

console.log(Array.prototype.MyFilter.call(arrayLike, x => x.includes('a')));