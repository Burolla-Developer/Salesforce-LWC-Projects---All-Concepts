import { LightningElement, api } from 'lwc';

export default class GrandChildComp extends LightningElement {

    @api Message;

    handleChange(event){
        this.Message = event.target.value;
    }
     handleClick(){
       const event = new CustomEvent('sendmessage', {
        detail : {Message : this.Message},
        bubbles : true,
        composed : true
       })
       this.dispatchEvent(event);
    }


}