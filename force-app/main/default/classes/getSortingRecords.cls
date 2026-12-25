public with sharing class getSortingRecords {
   @AuraEnabled(cacheable=true)
   public static List<Opportunity> oppList(string sortedBy, string sortedDirection,string searchKey){

    string sortByField = sortedBy;
    string sortDirection = sortedDirection;
    string searchQuery = (string.isNotEmpty(searchKey) ? '%'+searchKey+'%' : ' ');

    try {
         string query = 'SELECT Id,Name ,Amount From Opportunity WHERE Amount !=NULL';
         if(string.isNotEmpty(searchKey)){
            query+= ' AND  NAME LIKE  :searchQuery';
         }
         
        
         query+= ' ORDER BY  '  + sortByField + ' '+ sortDirection;
         
         return  Database.query(query);

    } catch (Exception e) {
        throw new AuraHandledException(e.getMessage());
    }
   }




   //Second method to andle deletion
   @AuraEnabled
   public static void deleteRecords(Id recId){
            try {
                Opportunity opp = [ SELECT Id From Opportunity WHERE Id = :recId ];
                delete opp;
            } 
              catch (Exception e) {
                throw new AuraHandledException('Error Deleting opportunity' + e.getMessage());
            }
            
   }
   @AuraEnabled(cacheable=true)
   public static void updateRecords( List<opportunity> oppList ){

            try {
                  update oppList;
            } 
              catch (Exception e) {
                throw new AuraHandledException('Error updating opportunity' + e.getMessage());
            }
            
   }
}