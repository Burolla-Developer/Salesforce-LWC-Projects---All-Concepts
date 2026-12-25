import { LightningElement,api } from 'lwc';
import NAME_FIELD from '@salesforce/schema/Account.Name';
import RATING_FIELD from '@salesforce/schema/Account.Rating';
import PHONE_FIELD from '@salesforce/schema/Account.Phone';
import {ShowToastEvent} from 'lightning/platformShowToastEvent';
import ACCOUNT_OBJECT from '@salesforce/schema/Account'

export default class LightningRecordEditForm extends LightningElement {

     objectApiName = ACCOUNT_OBJECT;
    @api recordId;
    name =  NAME_FIELD;
    rating = RATING_FIELD;
    Phone= PHONE_FIELD;

    handleSuccess(event){
        const recordId = event.detail.id;
        const Event = new ShowToastEvent({
            title : 'Account updated',
            message : `record with Id ${recordId} is updated`,
            variant : 'success'
        })
        this.dispatchEvent(Event);
    }
    
}