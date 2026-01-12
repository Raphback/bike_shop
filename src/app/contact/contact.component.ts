import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-contact',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './contact.component.html',
    styleUrl: './contact.component.css'
})
export class ContactComponent {
    contactData = {
        name: '',
        email: '',
        message: ''
    };

    submitted = false;

    onSubmit() {
        console.log('Contact Form Submitted:', this.contactData);
        this.submitted = true;

        // Simulate API call
        setTimeout(() => {
            // Reset after showing success message
            // this.submitted = false; 
        }, 3000);
    }
}
