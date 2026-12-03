const request = new XMLHttpRequest();

request.addEventListener('readystatechange', () => {
    //console.log(request, request.readyState);
    if (request.readyState === 4){
        console.log(request.responseText);
    }
});

request.open('get', 'https://jsonplaceholder.typicode.com/todos/');
request.send();

console.console.log(1);
console.console.log(2);

setTimeout(() => {
    console.log('callback function fired');
}, 2000);

console.console.log(3);
console.console.log(4);
// 