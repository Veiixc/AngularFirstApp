export class FaceSnap {

  location?: string;

    constructor(public title: string,
                public description: string, 
                public snaps: number, 
                public createDate: Date, 
                public imageUrl: string,
                ){}
                
  addSnap(): void {

    this.snaps++;

  }


  removeSnap(): void {

    this.snaps--;

  }
  setlocation(location : string):void{
    this.location = location;
  }
}