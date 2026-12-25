import { LightningElement } from 'lwc';

export default class ChildComp extends LightningElement {
    Employee = {};

    handleClick(){
        this.Employee = {
            Name: "Rajesh",
            Designation: "Developer",
            Salary: "10000",
            Location: "Hyderabad",
            Age: 25};
    

     const event = new CustomEvent('updateemployee', {detail: this.Employee});
     this.dispatchEvent(event);
    }
}
