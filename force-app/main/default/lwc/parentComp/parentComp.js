import { LightningElement } from 'lwc';

export default class ParentComp extends LightningElement {
    employeeName = {};

    handleUpdateEmployeeFromChild(event){
        this.employeeName = event.detail;
    }
}