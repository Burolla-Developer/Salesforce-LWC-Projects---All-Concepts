import { api, LightningElement, track, wire } from 'lwc';
import getContactlist from '@salesforce/apex/ContactsFromAccount.getContacts';
import { refreshApex } from '@salesforce/apex';
import { updateRecord } from 'lightning/uiRecordApi';



export default class InlineEditDataTable extends LightningElement {
   
     columns = [
        { label: 'id', fieldName: 'Id', type: 'text', editable: true, sortable: true },
        { label: 'First Name', fieldName: 'FirstName', type: 'text', editable: true , sortable: true},
        { label: 'Last Name', fieldName: 'LastName', type: 'text', editable: true, sortable: true }
    ];

    @track updateDraftValues = [];
    @track contacts;
    @api recordId;
    @track Error;
    sortedBy;
    sortedDirection;

    @wire(getContactlist, { recordId : '$recordId'})
    contacts({data,error}){
       if(data){
        this.contacts = data;
        this.Error = undefined;
       } 
       else if(error){
        this.Error = error;
        this.contacts = undefined;
       }
     
  }


  handleSave(event){
    this.updateDraftValues = event.detail.draftValues;
    console.log(JSON.stringify(this.updateDraftValues));
     const records = this.updateDraftValues.map((row) => {
        const fieldsToUpdate = {...row};
        console.log(JSON.stringify(fields));
        return { fields : fieldsToUpdate };
         
       
            })

    console.log(JSON.stringify(records));
    // this.updateDraftValues = [];
    //  records.map((record) => {
    //     updateRecord(record);
    //  })
    //  .then(() => {
    //     this.dispatchEvent(new showToastEvent({
    //         title : 'Success',
    //         message : 'Contacts Updated',
    //         variant : 'success'
    //     })
    //     );

    //     return refreshApex(this.contacts);
    // })
    // .catch((error) => {
    //     console.log(error);
    // })
     

    
  }


  handleSort(event){
           console.log(event.detail);
           const {fieldName, sortDirection} = event.detail;
           this.sortedBy = fieldName;
           this.sortedDirection = sortDirection;
           onDataSort(fieldName,sortDirection)
  }

  onDataSort(field,direction){
    let sortResult = [...this.contacts];
    sortResult.sort((a,b) => {
      let valueA = a[field];
      let valueB = b[field];

      if(typeof valueA === 'string'  && typeof valueB === 'string'){
        valueA = valueA.toLowerCase();
        valueB = valueB.toLowerCase();
        
      }
    })

  }



}