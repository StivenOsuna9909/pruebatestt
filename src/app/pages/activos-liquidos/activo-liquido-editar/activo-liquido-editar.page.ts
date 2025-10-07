import { environment } from './../../../../environments/environment';
/* eslint-disable max-len */
/* eslint-disable no-underscore-dangle */
import { Component, OnInit } from '@angular/core';
import { InteractionService } from 'src/app/services/interaction/interaction.service';
import { ActivoLiquidoModel, FondossLiquidoModel, InversionesLiquidoModel } from '../activo-liquido/activo-liquido.model';
import { ActivoLiquidoService } from '../activo-liquido/activo-liquido.service';

@Component({
  selector: 'app-activo-liquido-editar',
  templateUrl: './activo-liquido-editar.page.html',
  styleUrls: ['./activo-liquido-editar.page.scss'],
})
export class ActivoLiquidoEditarPage implements OnInit {

  listadoActivoLiquido;
  listadoInverLiquido;
  listadoFondosLiquido;

  formActivoLiquido: ActivoLiquidoModel = {
    caja: null,
    bancoEntidades: null,
    equivalenteEfevtivo: null,
    totalLiquido: null,
    saldoLiquido: null,
    estres: null,
  };

  formInverLiquido: InversionesLiquidoModel = {
    negociables: null,
    disponiblesventa: null,
    colecctivasinpermanencia: null,
    totalInversiones: null,
    saldoInversiones: null,
    estres: null,
  };

  formFondosLiquido: FondossLiquidoModel  = {
    cuentascorrientes: null,
    admfiduciarias: null,
    cuentasahorro: null,
    admcombolsa: null,
    admcombolsa2: null,
    depositoat: null,
    ahorroat: null,
    tavaladossif: null,
    cdat: null,
    admfiduciarias2: null,
    admfiduciarias3: null,
    bonosordinarios: null,
    saldoFondo: null,
    totalFondo: null,
    estres: null,
  };

  listAl;

  constructor(
    private _activoLiquidoSvc: ActivoLiquidoService,
    private _interactionSvc: InteractionService,
  ) {  }

  ngOnInit() {
    this.listarActivoLiquido();
  }

  changedDisponible() {
    this.formActivoLiquido.totalLiquido = this.formActivoLiquido.caja + this.formActivoLiquido.bancoEntidades + this.formActivoLiquido.equivalenteEfevtivo || 0;
    this.formActivoLiquido.saldoLiquido =  this.formActivoLiquido.caja + this.formActivoLiquido.bancoEntidades + this.formActivoLiquido.equivalenteEfevtivo || 0;
    this.formActivoLiquido.estres = this.formActivoLiquido.caja + this.formActivoLiquido.bancoEntidades + this.formActivoLiquido.equivalenteEfevtivo || 0;
  }

  changedInversiones() {
    this.formInverLiquido.totalInversiones = (this.formInverLiquido.negociables + this.formInverLiquido.disponiblesventa) * 0.5 + (this.formInverLiquido.colecctivasinpermanencia) * 0.8 || 0;
    this.formInverLiquido.saldoInversiones =  this.formInverLiquido.negociables + this.formInverLiquido.disponiblesventa + this.formInverLiquido.colecctivasinpermanencia || 0;
    this.formInverLiquido.estres = this.formInverLiquido.negociables + this.formInverLiquido.disponiblesventa + this.formInverLiquido.colecctivasinpermanencia || 0;
  }

  changedFondos() {
    this.formFondosLiquido.totalFondo = this.formFondosLiquido.cuentascorrientes + this.formFondosLiquido.admfiduciarias + this.formFondosLiquido.cuentasahorro + this.formFondosLiquido.admcombolsa + this.formFondosLiquido.admcombolsa2 + this.formFondosLiquido.depositoat + this.formFondosLiquido.ahorroat + this.formFondosLiquido.tavaladossif + this.formFondosLiquido.cdat + this.formFondosLiquido.admfiduciarias2 + this.formFondosLiquido.admfiduciarias3 + this.formFondosLiquido.bonosordinarios  || 0;
    this.formFondosLiquido.saldoFondo =  this.formFondosLiquido.cuentascorrientes + this.formFondosLiquido.admfiduciarias + this.formFondosLiquido.cuentasahorro + this.formFondosLiquido.admcombolsa + this.formFondosLiquido.admcombolsa2 + this.formFondosLiquido.depositoat + this.formFondosLiquido.ahorroat + this.formFondosLiquido.tavaladossif + this.formFondosLiquido.cdat + this.formFondosLiquido.admfiduciarias2 + this.formFondosLiquido.admfiduciarias3 + this.formFondosLiquido.bonosordinarios || 0;
    this.formFondosLiquido.estres = this.formFondosLiquido.cuentascorrientes + this.formFondosLiquido.admfiduciarias + this.formFondosLiquido.cuentasahorro + this.formFondosLiquido.admcombolsa + this.formFondosLiquido.admcombolsa2 + this.formFondosLiquido.depositoat + this.formFondosLiquido.ahorroat + this.formFondosLiquido.tavaladossif + this.formFondosLiquido.cdat + this.formFondosLiquido.admfiduciarias2 + this.formFondosLiquido.admfiduciarias3 + this.formFondosLiquido.bonosordinarios || 0;
  }

  async guardarFormActivoLiquido() {
    this._interactionSvc.presentLoading('Guardando información...');
    const response = await this._activoLiquidoSvc.agregarActivoLiquido(this.formActivoLiquido);
    this._interactionSvc.closeLoading();
    console.log(response);
  }

  async guardarFormInversionesLiquido() {
    this._interactionSvc.presentLoading('Guardando información...');
    const response = await this._activoLiquidoSvc.agregarInversionesLiquido(this.formInverLiquido);
    this._interactionSvc.closeLoading();
    console.log(response);
  }
  async guardarformFondosLiquido() {
    this._interactionSvc.presentLoading('Guardando información...');
    const response = await this._activoLiquidoSvc.agregarFondossLiquido(this.formFondosLiquido);
    this._interactionSvc.closeLoading();
    console.log(response);
  }

  listarActivoLiquido() {
    this._interactionSvc.presentLoading('Cargando información...');
    this._activoLiquidoSvc.listarActivoLiquido().subscribe({
      next: (data) => {
        if (data.length > 0) {
          console.log(data);
          this._interactionSvc.closeLoading();
          this._interactionSvc.presentToast(`${environment.uploadOk}`, 3000, 'primary');
          this.listAl = data;
        } else {
          this._interactionSvc.closeLoading();
          this._interactionSvc.presentToast(`${environment.uploadError}`, 4000, 'danger');
        }
      },
      error: () => {
        this._interactionSvc.closeLoading();
        this._interactionSvc.presentToast(`${environment.uploadError}`, 4000, 'danger');
      }
    });
  }

}

