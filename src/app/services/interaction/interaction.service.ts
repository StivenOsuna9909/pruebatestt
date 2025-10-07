/* eslint-disable object-shorthand */
/* eslint-disable no-underscore-dangle */
import { Injectable } from '@angular/core';
import { LoadingController, ToastController, } from '@ionic/angular';

@Injectable({
  providedIn: 'root'
})
export class InteractionService {

  loading: any;

  constructor(
    public _toastController: ToastController,
    public _loadingController: LoadingController
  ) { }

  async presentToast(mensaje: string, time: number, color: string) {
    const toast = await this._toastController.create({
      message: mensaje,
      position: 'middle',
      color: color,
      duration: time
    });
    toast.present();
  }

  async presentLoading(mensaje: string) {
    this.loading = await this._loadingController.create({
      cssClass: 'my-custom-class',
      message: mensaje,
    });
    await this.loading.present();
  }

  async closeLoading() {
    await this.loading.dismiss();
  }
}
