import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { IrlEditPage } from './irl-edit.page';

const routes: Routes = [
  {
    path: '',
    component: IrlEditPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class IrlEditPageRoutingModule {}
