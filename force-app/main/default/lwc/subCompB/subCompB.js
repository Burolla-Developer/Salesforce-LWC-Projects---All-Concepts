import { LightningElement,wire } from 'lwc';
import  { subscribe,unsubscribe, MessageContext } from 'lightning/messageService';
import myMessageChannel from '@salesforce/messageChannel/myMessageChannel__c';
export default class SubCompB extends LightningElement {

    @wire(MessageContext)
    MessageContext;

    subscribe = null;
    userName = '';

    connectedCallback(){
        this.subscribe = subscribe(this.MessageContext, myMessageChannel, (message) => {
            this.userName = message.userName;
        });
    }

    disconnectedCallback(){
        unsubscribe(this.subscribe);
    }

}