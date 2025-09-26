import { Component, Input, OnInit, Output, } from '@angular/core';
import { FaceSnap } from './models/face-snap';
import { CommonModule, NgStyle,NgClass } from '@angular/common';

@Component({
  selector: 'app-opclass',
  standalone: true,
  imports: [CommonModule, NgStyle, NgClass],
  templateUrl: './opclass.component.html',
  styleUrls: ['./opclass.component.scss']
})
export class OpclassComponent implements OnInit {
  @Input( ) facesnap!: FaceSnap;
  snapBoutton!: string;
  userHasSnap!: boolean;

  ngOnInit(): void {

    this.snapBoutton = "snap!";
    this.userHasSnap = false;
  }
  onSnap(): void {
    if(this.userHasSnap){
      this.facesnap.removeSnap();
      this.snapBoutton= "unsnap !";
      this.userHasSnap = false;
    }else{
      this.facesnap.addSnap();
      this.snapBoutton= "snap !"
      this.userHasSnap = true;
    }
console.log(this.facesnap.snaps);

  }
}
