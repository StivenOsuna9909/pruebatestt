/* eslint-disable no-underscore-dangle */
import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { environment } from 'src/environments/environment';
import { InteractionService } from '../../../services/interaction/interaction.service';
import { IrlService } from './irl.service';

@Component({
  selector: 'app-irl',
  templateUrl: './irl.page.html',
  styleUrls: ['./irl.page.scss'],
})
export class IrlPage implements OnInit {

  listIrl;

  constructor(
    private _navigation: NavController,
    private _interactionSvc: InteractionService,
    private _irlService: IrlService
  ) { }

  ngOnInit() {
    this.listarActivoLiquido();
  }

  listarActivoLiquido() {
    this._interactionSvc.presentLoading('Cargando información...');
    this._irlService.listarIrl().subscribe({
      next: (data) => {
        if (data.length > 0) {
          console.log(data);
          this._interactionSvc.closeLoading();
          this._interactionSvc.presentToast(`${environment.uploadOk}`, 2000, 'primary');
          this.listIrl = data;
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

  nexPage(): any{
    return this._navigation.navigateBack('/irl-edit');
  }

}
