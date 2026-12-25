import { LightningElement ,wire} from 'lwc';
import {  publish, MessageContext } from 'lightning/messageService';
import myMessageChannel from '@salesforce/messageChannel/myMessageChannel__c';

export default class PubCompA extends LightningElement {
    userName;
     
    @wire(MessageContext)
    MessageContext;

     userNameChange(event){
        this.userName = event.target.value;
    }

    submitName(){
        const payload = {
            userName: this.userName
        };
        publish(this.MessageContext, myMessageChannel, payload);
        this.userName = '';
    }

      
}