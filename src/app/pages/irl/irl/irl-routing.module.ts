import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { IrlPage } from './irl.page';

const routes: Routes = [
  {
    path: '',
    component: IrlPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class IrlPageRoutingModule {}
