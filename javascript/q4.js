/**
 * @param {Array} arr
 * @param {number} depth
 * @return {Array}
 */
var flat = function (arr, n) {
  let result = [];
  
  function dfs(currentArr,currentdepth){
    for(let i = 0 ; i < currentArr.length ; i++){
        if(Array.isArray(currentArr[i])){
            if(currentdepth < n ){
                dfs(currentArr[i] , currentdepth + 1);
            }
            else{
                result.push(currentArr[i]);
            }
        }
        else{
            result.push(currentArr[i]);
        }
    }
  }

  dfs(arr,0)
  return result;
};

console.log(flat([1,2,[3,4,[5,6],3],[4,3,2]],1));
