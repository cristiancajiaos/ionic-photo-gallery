import { Injectable } from '@angular/core';
import { Camera } from '@capacitor/camera'
import { UserPhoto } from '../interfaces/user-photo';
import { MediaResult } from '@capacitor/camera';

@Injectable({
  providedIn: 'root',
})
export class PhotoService {

  public photos: UserPhoto[] = [];

  public async addNewToGallery() {
    const capturedPhoto = await Camera.takePhoto({
      quality: 100
    });

    const savedImageFile = await this.savePicture(capturedPhoto);

    this.photos.unshift(savedImageFile);
  }

  private async savePicture(mediaResult: MediaResult) {
    return {
      filepath: 'soon...',
      webviewPath: 'soon...'
    }
  }
}
