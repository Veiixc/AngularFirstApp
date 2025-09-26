import { NgModule } from '@angular/core';

import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { XyzComponent } from './xyz/xyz.component';
import { OpclassComponent } from './opclass/opclass.component';

@NgModule({
  declarations: [
    AppComponent,
    XyzComponent,
  ],
  imports: [
    BrowserModule,
    OpclassComponent  
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
