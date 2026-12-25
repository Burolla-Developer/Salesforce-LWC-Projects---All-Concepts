import { LightningElement } from 'lwc';

export default class ChildCompForEventNotify extends LightningElement {

    messageFromChild = '';
     handleMessage(event){
         this.messageFromChild = event.detail.Message;
     }
}