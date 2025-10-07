import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { Tabs2Page } from './tabs2.page';

const routes: Routes = [
  {
    path: '',
    redirectTo: '/tabs2/viviendaVentanilla',
    pathMatch: 'full'
  },
  {
    path: '',
    component: Tabs2Page,
    children: [
      {
        path: 'viviendaVentanilla',
        loadChildren: () => import ( '../rcvventanilla/rcvventanilla.module' ).then( m => m.RcvventanillaPageModule ),
      },
      {
        path: 'viviendaLibranza',
        loadChildren: () => import ( '../rcvlibranza/rcvlibranza.module' ).then( m => m.RcvlibranzaPageModule ),
      },
      {
        path: 'cMicrocrVentanilla',
        loadChildren: () => import ( '../rcmventani/rcmventani.module' ).then( m => m.RcmventaniPageModule ),
      },
      {
        path: 'cMicrocreLibranza',
        loadChildren: () => import ( '../rcmlibranza/rcmlibranza.module' ).then( m => m.RcmlibranzaPageModule ),
      },
      
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class Tabs2PageRoutingModule {}
