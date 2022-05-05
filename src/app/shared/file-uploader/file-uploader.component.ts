import { Component, HostListener, OnInit } from '@angular/core';

@Component({
  selector: 'app-file-uploader',
  templateUrl: './file-uploader.component.html',
  styleUrls: ['./file-uploader.component.scss'],
})
export class FileUploaderComponent implements OnInit {
  files: any[] = [];
  file: any;
  dragover: boolean = false;
  drop: boolean = false;
  uploadProgress: boolean = false;
  uploadProgressValue: number = 0;
  uploadSuccess: boolean = false;

  constructor() {}

  ngOnInit(): void {}

  @HostListener('dragover', ['$event']) private onDragOver(evt: any) {
    evt.preventDefault();
    evt.stopPropagation();
    this.dragover = true;
  }

  @HostListener('drop', ['$event']) private onDrop(evt: any) {
    evt.preventDefault();
    evt.stopPropagation();
    this.drop = true;
    this.dragover = false;
    let files = evt.dataTransfer.files;
    this.onFileUpload(files[0]);
  }

  fileUploadHandler(event: any) {
    this.onFileUpload(event.target.files[0]);
  }

  async onFileUpload(file: any): Promise<void> {
    console.log(file);
    this.uploadProgress = true;
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (_event) => {
      this.file = reader.result;
    };

    while (this.uploadProgressValue < 100) {
      await this.timer(10);
    }
    this.uploadSuccess = true;
    this.uploadProgress = false;
  }

  timer(ms: number): Promise<unknown> {
    this.uploadProgressValue += 1;
    return new Promise((res) => setTimeout(res, ms));
  }

  onFileChange(pFileList: any): void {
    console.log(pFileList);
    this.files = Object.keys(pFileList).map((key: any) => pFileList[key]);
    // this._snackBar.open("Successfully upload!", 'Close', {
    //   duration: 2000,
    // });
  }
}
