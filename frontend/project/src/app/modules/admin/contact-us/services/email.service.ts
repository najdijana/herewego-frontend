import { Injectable } from '@angular/core';
import emailjs, { EmailJSResponseStatus } from 'emailjs-com';

@Injectable({
  providedIn: 'root'
})
export class EmailService {

  private userID = 'ekcQKOZlNtXHDtSPL'; // Replace with your EmailJS user ID

  constructor() { }

  sendEmail(formData: any): Promise<EmailJSResponseStatus> {
    const serviceID = 'service_4k8xz6f'; // Replace with your EmailJS service ID
    const templateID = 'template_br6rzqv'; // Replace with your EmailJS template ID
    
    return emailjs.send(serviceID, templateID, formData, this.userID);
  }
}