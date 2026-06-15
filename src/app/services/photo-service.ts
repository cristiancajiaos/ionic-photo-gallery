import { Injectable } from '@angular/core';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera'

@Injectable({
  providedIn: 'root',
})
export class PhotoService {

  public async addNewToGallery() {
    const capturedPhoto = await Camera.takePhoto({
      quality: 100
    });
  }
}
