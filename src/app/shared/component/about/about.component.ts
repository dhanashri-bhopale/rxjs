import { Component, OnInit } from '@angular/core';
import { OfService } from '../../services/of.service';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent implements OnInit {

  constructor(
    private _ofService : OfService
  ) { }

  num: Array<number> = []
  evenNum : Array<number> = []
  oddNum : Array<number> = []
  divByThree : Array<number> = []
  NumStr : Array<string> = []
  DivThreeSix : Array<number> = []
  Greater : Array<number> = []
  less : Array<number> = []

  ngOnInit(): void {
    this._ofService.num$.subscribe({
      next : num => {
        this.num.push(num)
      }
    })

    this._ofService.Even$.subscribe(res => this.evenNum.push(res))

    this._ofService.Odd$.subscribe(res => this.oddNum.push(res))

    this._ofService.divByThree$.subscribe(res =>this.divByThree.push(res))

    this._ofService.numStr$.subscribe(res => this.NumStr.push(res))

    this._ofService.divThreeSix$.subscribe(res => this.DivThreeSix.push(res))

    this._ofService.greater$.subscribe(res => this.Greater.push(res))

    this._ofService.less$.subscribe(res => this.less.push(res))
  }

}
