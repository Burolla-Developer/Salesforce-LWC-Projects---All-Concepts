import { LightningElement, track,wire } from 'lwc';
import getOppRecords from '@salesforce/apex/getSortingRecords.oppList'
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import Name from '@salesforce/schema/Account.Name';
import deleteRecords from '@salesforce/apex/getSortingRecords.deleteRecords'
import { refreshApex } from '@salesforce/apex';


export default class SortDataTale extends LightningElement {

   @track sortedBy = 'Name';
   @track sortedDirection = 'asc';
   @track opps;
   @track Error;
   @track searchKey = '';

   actions = [
    { label: 'View', name: 'View'},
    { label: 'Delete', name: 'Delete'}

   ]

   columns = [
    { label: 'id', fieldName: 'Id', type: 'text',  sortable: true },
    { label: 'Name', fieldName: 'Name', type: 'text',  sortable: true},
    { label: 'Amount', fieldName: 'Amount', type: 'Number',  sortable: true },
    { type : 'action', 
      typeAttributes : {
        rowActions : this.actions,
        menuAlignment: 'auto'
      }}
];

    handleSearch(event){
          this.searchKey = event.target.value;  
   }

   @wire(getOppRecords,{sortedBy : '$sortedBy', sortedDirection : '$sortedDirection', searchKey  : '$searchKey'})
   Opps({data,error}){
    if(data){
         this.opps = data;
         this.Error = undefined;
    } else if(error){
        this.Error = error;
        this.opps = undefined;
    }
   }
   
   handleSort(event){
            this.sortedBy = event.detail.fieldName;
            this.sortedDirection = event.detail.sortDirection
   }


   handleRowAction(event){
    const actionName = event.detail.action.name;
    console.log('Action :' + JSON.stringify(event.detail));
    const row = event.detail.row.Id;
    console.log('ID :' + row);
         if(actionName === 'Delete'){
           
            this.handleRowDeletion(row);
         }
   }

   handleRowDeletion(recordId){
    console.log(`Deleting record with Id: ${recordId}`);
    let record = recordId;
           deleteRecords({recId :recordId})
            .then(() => {
                this.dispatchEvent(new ShowToastEvent({
                    title : 'Success',
                    message : record + 'deleted Successfully' ,
                    variant: 'success'
                }));
                return refreshApex( this.opps);
            })
            .catch((error) => {
                let errorMessage = error?.body?.message || 'An Unexpected error occured';
                this.dispatchEvent(new ShowToastEvent({
                    title : 'Error',
                    Message : errorMessage,
                    Variant: 'error'
                }))
            })
          
            
   }

}