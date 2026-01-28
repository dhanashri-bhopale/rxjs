import { Injectable } from '@angular/core';
import { filter, map, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OfService {

  constructor() { }

  num$ : Observable<number> = of(11, 12, 13, 14, 15, 16, 17, 18, 19, 20);
  Even$ : Observable<number> = this.num$.pipe(
    filter(num => num % 2 === 0)
  )
  Odd$ : Observable<number> = this.num$.pipe(
    filter(num => num % 2 !== 0)
  )
  divByThree$ : Observable<number> = this.num$.pipe(
    filter(num => num % 3 === 0)
  )
  numStr$ : Observable<string> = this.num$.pipe(
    map(res => `The number is ${res}`)
  )
  divThreeSix$ : Observable<number> = this.num$.pipe(
    filter(num => num % 3 === 0 && num % 6 === 0)
  )
  greater$ : Observable<number> = this.num$.pipe(
    filter(res => res >= 15)
  )
  less$ : Observable<number> = this.num$.pipe(
    filter(res => res <= 15)
  )

  str : Array<string> = ['Cricket', 'Badminton', 'FootBall', 'Chess', 'Cards']
  str$ : Observable<string[]> = of(this.str)
  strString$ : Observable<string[]> = this.str$.pipe(
    map(res => res.map(str => `I Love ${str}`))
  )
  strUpper$ : Observable<string[]> = this.str$.pipe(
    map(res => res.map(str => str.toUpperCase()))
  )
  strLower$ : Observable<string[]> = this.str$.pipe(
    map(res => res.map(str => str.toLowerCase()))
  )
}
