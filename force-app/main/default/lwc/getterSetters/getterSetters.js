import { api ,track} from "lwc";
import { LightningElement } from 'lwc';

export default class GetterSetters extends LightningElement {
   @track  Name;
   @track  tempAge;
   @track errorMessage;

    handleNameChange(event){
        this.Name = event.target.value;
    }
    AgeHandler(event){
        this.tempAge = event.target.value;
    }
    
    @api
    get Age(){
        return this.tempAge;
     }
     set Age(value){
         if(value < 0 || value > 100){
              this.errorMessage = "Please enter a valid age";
              this.tempAge = 0;
         } else {
         this.tempAge = value;
         this.errorMessage = '';
         }
     }

    updateDetails(){
        this.Age = this.tempAge;
    }



   
}