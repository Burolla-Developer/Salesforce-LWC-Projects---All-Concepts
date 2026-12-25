import { LightningElement } from 'lwc';

export default class ParentCompLCH extends LightningElement {

    showChild = false;

    handleClick(){
        this.showChild = this.showChild ? false : true;
    }

      constructor(){
        super();
        console.log('parent constructor' );
    }

     connectedCallback() {
        console.log('parent connectedCallback');
    }

    disconnectedCallback() {
        console.log('parent disconnectedCallback');
    }

    renderedCallback() {
        console.log('parent renderedCallback');
    }
}