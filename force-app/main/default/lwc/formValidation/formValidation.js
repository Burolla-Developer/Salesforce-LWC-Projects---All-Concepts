import { LightningElement ,track} from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class FormValidation extends LightningElement {
    name = '';
     age;
     dob;

    handleNameChange(event) {
        this.name = event.target.value;
    }

    handleAgeChange(event) {
        this.age = event.target.value;
    }

    handleDobChange(event) {
        this.dob = event.target.value;
    }

    handleSubmit(event) {

        // Handle form submission logic — e.g. validation etc.
        event.preventDefault();
        const inputs = this.template.querySelectorAll('lightning-input');
        let isValid = true;
        if (inputs) {
            console.log(inputs);
            inputs.forEach((input) => {
                if(!input.checkValidity()) {
                    input.reportValidity();
                    isValid = false;
                   }
            });
            if(isValid) {
                // Show a toast notification
                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Form Submitted',
                        message: 'The form has been submitted!',
                        variant: 'success'
                    })
                );
        };
    }
}
}
