import { LightningElement } from 'lwc';

export default class ChildCompLch extends LightningElement {

    constructor(){
        super();
        console.log('Child constructor' );
    }

     connectedCallback() {
        console.log('Child connectedCallback');
    }

    disconnectedCallback() {
        console.log('Child disconnectedCallback');
    }

    renderedCallback() {
        console.log('Child renderedCallback');
    }
}