import { Component, OnInit } from '@angular/core';

interface Componente{
  icon: string;
  name: string;
  redirecTo: string;
}

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
})
export class InicioPage implements OnInit {

  componentes: Componente [] = [
    {
      icon:'analytics-sharp',
      name: 'I.R.L',
      redirecTo: '/irl'
    },
    {
      icon:'bar-chart-sharp',
      name: 'I.R.L Estrés',
      redirecTo: '/irlestres'
    },
    {
      icon:'diamond-sharp',
      name: 'Activos Líquidos',
      redirecTo: '/activo-liquido'
    },
    {
      icon:'bowling-ball-sharp',
      name: 'I.Prom. Morosidad',
      redirecTo: '/iprommorosidad'
    },
    {
      icon:'briefcase-sharp',
      name: 'I.Prom. Morosidad Pa',
      redirecTo: '/iprommorosidadpa'
    },
    {
      icon:'build-sharp',
      name: 'I. Recaudo Aportes',
      redirecTo: '/iraportes'
    },
    {
      icon:'albums-sharp',
      name: 'R. Cartera Consumo',
      redirecTo: '/tabs'
    },
    {
      icon:'speedometer-sharp',
      name: 'R. Cartera Vivienda',
      redirecTo: '/tabs2'
    },

  ];

  constructor() { }

  ngOnInit() {
  }

}
