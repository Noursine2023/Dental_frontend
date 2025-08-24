import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpHeaders, HttpClientModule } from '@angular/common/http';
import {environment} from '../environments/environment'
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {


  selectedModel: string = 'yolo';
  selectedFile: File | null = null;
  inputImage: string | null = null;
  imageResult: string | null = null;
  isLoading = false;

  private apiUrl = 'https://noursine-dental-segmentation-detection-api.hf.space/predict/';
  private bearerToken = environment.hfToken;
  constructor(private http: HttpClient) {}

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
    if (this.selectedFile) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.inputImage = e.target.result;
      };
      reader.readAsDataURL(this.selectedFile);
    }
  }

  onSubmit() {
    if (!this.selectedFile || !this.selectedModel) return;

    this.isLoading = true;

    const formData = new FormData();
    formData.append('file', this.selectedFile);
    formData.append('model', this.selectedModel);

    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.bearerToken}`,
    });

    this.http.post<any>(this.apiUrl, formData, { headers }).subscribe({
      next: (res) => {
        this.imageResult = res.image_base64;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Prediction error:', err);
        this.isLoading = false;
      }
    });
  }
}