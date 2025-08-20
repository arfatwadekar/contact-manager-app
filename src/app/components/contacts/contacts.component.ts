import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contacts',
  imports: [CommonModule, FormsModule],
  templateUrl: './contacts.component.html',
  styleUrl: './contacts.component.scss',
})
export class ContactsComponent implements OnInit {
  http = inject(HttpClient);
  getAllContacts: any[] = [];
  resetContact() {
    return {
      id: 0,
      name: '',
      username: '',
      email: '',
      address: {
        street: '',
        suite: '',
        city: '',
        zipcode: '',
        geo: {
          lat: '',
          lng: '',
        },
      },
      phone: '',
      website: '',
      company: {
        name: '',
        catchPhrase: '',
        bs: '',
      },
    };
  }

  newContact: any = this.resetContact();

  ngOnInit(): void {
    this.AllContact();
  }

  AllContact() {
    this.http
      .get('https://jsonplaceholder.typicode.com/users')
      .subscribe((res: any) => {
        this.getAllContacts = res;
      });
  }

  OnEdit(data: any) {
    this.newContact = data;
  }

  onDelete(id: number) {
    if (confirm('Are you sure you want to delete this contact?')) {
      this.http
        .delete(`https://jsonplaceholder.typicode.com/users/${id}`)
        .subscribe(() => {
          // Remove from local list (table)
          this.getAllContacts = this.getAllContacts.filter((c) => c.id !== id);
        });
    }
  }

  onUpdate() {
    this.http
      .put(
        `https://jsonplaceholder.typicode.com/users/${this.newContact.id}`,
        this.newContact
      )
      .subscribe(() => {
        // Update locally so the table reflects the change
        const index = this.getAllContacts.findIndex(
          (c) => c.id === this.newContact.id
        );
        if (index > -1) {
          this.getAllContacts[index] = { ...this.newContact };
        }

        // ✅ Reset form after update
        this.newContact = this.resetContact();
      });
  }

  OnAdd() {
    this.http
      .post('https://jsonplaceholder.typicode.com/users', this.newContact)
      .subscribe((res: any) => {
        // JSONPlaceholder always returns a fake new id (usually 11+)
        this.getAllContacts.push(res);

        // Reset form
        this.newContact = this.resetContact();
      });
  }
}
