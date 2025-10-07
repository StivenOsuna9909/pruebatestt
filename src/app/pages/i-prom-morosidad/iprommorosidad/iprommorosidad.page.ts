import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { NavController } from '@ionic/angular';
import { InteractionService } from 'src/app/services/interaction/interaction.service';
import { environment } from 'src/environments/environment';
import { IrlService } from '../../irl/irl/irl.service';

@Component({
  selector: 'app-iprommorosidad',
  templateUrl: './iprommorosidad.page.html',
  styleUrls: ['./iprommorosidad.page.scss'],
})
export class IprommorosidadPage implements OnInit {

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
