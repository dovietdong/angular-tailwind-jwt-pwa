import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReportListComponent } from './report-list/report-list.component';
import { ReportCreateEditComponent } from './report-create-edit/report-create-edit.component';
import {RouterModule, Routes} from "@angular/router";

const routes: Routes = [
  {
    path: '',
    component: ReportListComponent
  }
];

@NgModule({
  declarations: [
    ReportListComponent,
    ReportCreateEditComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
  ]
})
export class ReportModule { }
