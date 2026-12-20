import { Observable } from 'rxjs';


// 1. OBSERVABLE (The Producer)
// Nothing runs yet—this only defines what happens when someone subscribes.
const hiObservable$ = new Observable<string>((subscriber) => {
    const intervalId = setInterval(() => {
        subscriber.next("hi");
    }, 1000);

    return function unsubscribe() {
        clearInterval(intervalId);
        console.log("Timer cleaned up!")
    }
})


// 2. OBSERVER (The Consumer)
// Defines how to react when values arrive.
const subscription = hiObservable$.subscribe({
    next: (value) => console.log(value),
    error: (err) => console.log(err),
    complete: () => console.log('stream complete'),
})

//3.Cleanup
setTimeout(() => {
    subscription.unsubscribe();
}, 3500);