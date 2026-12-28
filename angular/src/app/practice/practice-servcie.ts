import { Service } from '@angular/core';

@Service()
export class PracticeServcie {
    count: number = 0;

    onClick() {
        this.count++
        console.log("this is the  counter");
    }


}
