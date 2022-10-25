import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { UserSettingService } from 'src/app/service/user-setting.service';

@Component({
  selector: 'app-add-profile-image-dialog',
  templateUrl: './add-profile-image-dialog.component.html',
  styleUrls: ['./add-profile-image-dialog.component.scss']
})
export class AddProfileImageDialogComponent implements OnInit {
  
  disabledButton: boolean = false;
  isImageUploaded: boolean = false;
  selectedImage: any;
  img : any;

 
  constructor(
   
    public dialogRef: MatDialogRef<AddProfileImageDialogComponent>,
    private userSetting : UserSettingService,
  ) { }

  ngOnInit(): void {
  }

  onFileSelected(event: any){

    this.selectedImage = event.target.files[0];
    let fd = new FormData();
    fd.append('image', this.selectedImage, this.selectedImage.name);
    // Add API for upload image
    


    this.img = this.selectedImage;
    this.isImageUploaded = true;
    const files = event.target.files;
    if (files.length === 0)
        return;

    const mimeType = files[0].type;
    if (mimeType.match(/image\/*/) == null) {
        // this.message = "Only images are supported.";
        return;
    }

    const reader = new FileReader();
    reader.readAsDataURL(files[0]); 
    reader.onload = (_event) => { 
        this.img = reader.result; 
    }

    this.userSetting.uploadImage(fd).subscribe((resp) => {
        
    })

  }


}
