import { Component, OnDestroy, OnInit } from '@angular/core';
import { OfService } from '../../services/of.service';
import { interval, Observable, Subscription } from 'rxjs';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit, OnDestroy {

  constructor(
    private _ofService : OfService
  ) { }

  str !: Array<string> 
  strString !: Array<string>
  strUpper !: Array<string>
  strlower !: Array<string>

  setInterval !: Subscription
  ngOnInit(): void {

    this.setInterval = interval(1000)
    .subscribe((num: number) => {
      console.log(num)
    })

    this._ofService.str$.subscribe(res => this.str = res)

    this._ofService.strString$.subscribe(res => this.strString = res)

    this._ofService.strUpper$.subscribe(res => this.strUpper = res)

    this._ofService.strLower$.subscribe(res => this.strlower = res)

  }

  ngOnDestroy(): void {
    this.setInterval.unsubscribe()
  }

}
