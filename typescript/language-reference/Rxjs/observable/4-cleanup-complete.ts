import { Observable } from "rxjs";


//1.Observable (Producer)
const hi$ = new Observable<string>((subscriber) => {
    //start the stream for every 1000 seconds
    const intervalId = setInterval(() => {
        subscriber.next("hi");
    }, 1000);

    //Finish the stream after 3.5 seconds
    const timeoutId = setTimeout(() => {
        subscriber.complete();
    }, 3500);

    return function unsubscribe() {
        clearInterval(intervalId);
        clearTimeout(timeoutId);
        console.log('timer cleaning up!');
    };
});

//2.Consumer

const subscription = hi$.subscribe({
    next: (value) => console.log(value),
    error: (err) => console.log(err),
    complete: () => console.log('Stream complete'),
})


