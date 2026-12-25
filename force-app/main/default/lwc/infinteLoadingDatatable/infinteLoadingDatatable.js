import { LightningElement, track, wire } from 'lwc';
import getAccounts from '@salesforce/apex/AccountController2.getAccounts';

const columns = [
    { label: 'Id', fieldName: 'Id', type: 'text' },
    { label: 'Name', fieldName: 'Name', type: 'text'},
    { label: 'Rating', fieldName: 'Rating', type: 'text'}
  
];

export default class LazyLoadingLWCDemo extends LightningElement {
   @track accounts=[];
    error;
     columns = columns;
     limitSize = 5;
    rowOffSet=0;
    isInfiniteLoading = true;
    @track isLoading = false;
  
   connectedCallback() {
        this.loadData();
   }

   async   loadData(){
    this.isLoading = true;
    try{
         const result = await getAccounts({limitSize: this.limitSize, offsetSize: this.rowOffSet});
           if(result.length >0){
           this.accounts = [...this.accounts,...result];
           this.rowOffSet += this.limitSize;
           }
           else{
           this.isInfiniteLoading = false;
           this.isLoading = false;
           }
           this.error = undefined;
           //console.log('result is ', JSON.stringify(result));
           console.log('accounts', this.accounts);
          
    }
      catch(error){
        console.log('error', error);
        console.log('First Update');

    } finally{
            this.isLoading = false;
    }
        
      
   }

  async loadMoreData(event){

    if(!this.isInfiniteLoading){
        return;
    }
    
     event.target.isLoading = true;
        await this.loadData();
        event.target.isLoading = false;
   
   }
}