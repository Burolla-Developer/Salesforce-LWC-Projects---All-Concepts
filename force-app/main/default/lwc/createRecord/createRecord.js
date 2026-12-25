import { LightningElement ,track} from 'lwc';

import createAcc from '@salesforce/apex/ContactClass.createAccount';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class CreateRecord extends LightningElement {
    
     @track Name;
    @track phone;

    nameHandler(event){
         this.Name = event.target.value;

    }
   
    phoneHandler(event){
         this.phone = event.target.value;

    }


    async  buttonHandler(){
             // Simple validation
        if (!this.Name ||  !this.phone) {
            console.log('All fields are required!');
            return;
        }
       
          try {

             const accrec = await createAcc({name: this.Name, phone: this.phone })
            
                 console.log(accrec);

                 const event = new ShowToastEvent({
                    title: 'Success',
                    message: `Account ${this.Name} created successfully`,
                    variant: 'success',
                 })
                 this.dispatchEvent(event);
                 this.Name = '';
                 this.phone = '';
              }
              catch(error){
                  console.error(error);    

              }
              

    }

}