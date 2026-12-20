import { Observable } from 'rxjs';

const hi$ = new Observable<string>((subscriber) => {
    const id = setInterval(() => subscriber.next('hi'), 1000);
    return () => clearInterval(id);
});

const subscription = hi$.subscribe({
    next: (value) => console.log(value),
    complete: () => console.log('Done'),
});

setTimeout(() => subscription.unsubscribe(),5000);