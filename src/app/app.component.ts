import { Component, Output, Input } from '@angular/core';
import { User } from './user';
import { FaceSnap } from './opclass/models/face-snap';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'my-app';

  message: string = '';

  receiveMessage(event: string) {
    this.message = event;
  }
  user: User = {
    id: 1,
    name: 'John Doe',
    username: 'johndoe',
    email: 'john@example.com'
  };

  isUserActive = true;

  users = [
    { name: 'Alice', isActive: true, isAdmin: false },
    { name: 'Bob', isActive: false, isAdmin: true },
    { name: 'Charlie', isActive: true, isAdmin: true },
    { name: 'Dave', isActive: false, isAdmin: false }
  ];
  mySnap!: FaceSnap;
  Othersnap!: FaceSnap;
  snapTab!: FaceSnap[];

  ngOnInit(): void {
    // this.mySnap = new FaceSnap(
    //   'Archibald',
    //   'mon ami !',
    //   120,
    //   new Date(),
    //   "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGakkUEbXyfann4M16v9CV-sTa915cUOdh9g&s",
    // )
    this.snapTab = [
      new FaceSnap(
        'Archibald',
        'mon ami !',
        120,
        new Date(),
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGakkUEbXyfann4M16v9CV-sTa915cUOdh9g&s",
      ),
      new FaceSnap(
        'thales',
        'logo',
        168,
        new Date(),
        "data:image/png;base64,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",
      )
    ]
    this.snapTab[1].setlocation('Gennevilliers');
  }
}
