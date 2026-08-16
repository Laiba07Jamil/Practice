/**
 * @param {Function} fn
 * @param {number} t
 * @return {Function}
 */
var timeLimit = function(fn, t) {
    
    return async function(...args) {
        return new Promise((resolve,reject) => {
            setTimeout(() => {
                reject("Time limit exceeded");
            },t)

            fn(...args).then((res) => {
                clearTimeout();
                resolve(result);
            }).catch((err) => {
                clearTimeout();
                reject(err);
            });
        })     
    }
    
};

fn =
async (n) => { await new Promise(res => setTimeout(res, 100)); return n * n; }
 