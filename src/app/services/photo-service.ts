import { Injectable } from '@angular/core';
import { Camera } from '@capacitor/camera'
import { UserPhoto } from '../interfaces/user-photo';
import { MediaResult } from '@capacitor/camera';
import { Filesystem, Directory} from '@capacitor/filesystem';
import { Preferences } from '@capacitor/preferences';

@Injectable({
  providedIn: 'root',
})
export class PhotoService {

  public photos: UserPhoto[] = [];

  private PHOTO_STORAGE: string = 'photos';

  public async addNewToGallery() {
    const capturedPhoto = await Camera.takePhoto({
      quality: 100
    });

    const savedImageFile = await this.savePicture(capturedPhoto);

    this.photos.unshift(savedImageFile);

    Preferences.set({
      key: this.PHOTO_STORAGE,
      value: JSON.stringify(this.photos)
    });
  }

  private async savePicture(mediaResult: MediaResult) {
    // Foto --> Se lee a Blob --> Se convierte a formato base64
    const response = await fetch(mediaResult.webPath!);
    const blob = await response.blob();
    const base64Data = (await this.convertBlobToBase64(blob)) as string;

    // Escribir archivo al directorio data
    const fileName = Date.now() + '.jpeg';
    const savedFile = await Filesystem.writeFile({
      path: fileName,
      data: base64Data,
      directory: Directory.Data
    });

    // Se usa webPath para mostrar la nueva imagen en lugar de base64
    // ya que ya está cargada en memoria
    return {
      filepath: fileName,
      webviewPath: mediaResult.webPath
    };
  }

  private convertBlobToBase64(blob: Blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        resolve(reader.result)
      };
      reader.readAsDataURL(blob);
    });
  }

  public async loadSaved() {
    // Se recupera el arreglo cacheado de fotos
    const { value: photoList } = await Preferences.get({key: this.PHOTO_STORAGE});
    this.photos = (photoList ? JSON.parse(photoList) : []) as UserPhoto[];

    // Se muestra la foto leyendo en formato base64
    for (let photo of this.photos) {
      const readFile = await Filesystem.readFile({
        path: photo.filepath,
        directory: Directory.Data
      });

      // En web, se carga la foto como datos de tipo base64
      photo.webviewPath = `data:image/jpeg;base64,${readFile.data}`;
    }
  }
}
