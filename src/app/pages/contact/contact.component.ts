import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {

  sendEmail(form: NgForm) {
    if (form.valid) {
      console.log(form.value);
      alert('Message Sent Successfully!');
      form.reset();
    }
  }

}