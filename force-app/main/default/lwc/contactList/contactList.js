import { LightningElement,track, wire } from 'lwc';
import getcontacts from '@salesforce/apex/ContactController.getContacts';
const columns = [
    { label: 'FirstName', fieldName: 'FirstName',type : text },
    { label: 'LastName', fieldName: 'LastName', type: 'text' }
];

export default class contactList extends LightningElement {

@track data;
@track Error;


@track columns = columns;

@wire(getcontacts)
Contacts({data,Error}){
if (data) {
    this.data = data;
} else if(Error){
    this.Error = Error;
}
}


}