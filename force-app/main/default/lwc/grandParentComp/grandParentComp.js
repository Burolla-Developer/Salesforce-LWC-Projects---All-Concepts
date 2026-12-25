import { LightningElement } from 'lwc';

export default class GrandParentComp extends LightningElement {

    MessageFromGrand;

    handleMessage(event){
        this.MessageFromGrand = event.detail.Message;
}
}